/*******************************************************************************
* Catalogs.jss
* Get catalog tables needed
*
* Carlos Kassab
* 2026-October-23
********************************************************************************/

// Load order: global config → project config → all libraries
// NOTE: In REPL, CWD must be the catalogs/ folder (or use absolute paths).
load('../lib/GeneralETL_ConfigVariables.jss')
load('CatalogsConfig.jss')
load('../lib/ETL_GeneralLibs.jss')

const { config, db, utils } = globalThis


// Run number
const processRunNumber = utils.GetNumericDateTime()
print('Process Run Number: ' + processRunNumber)

// When debugging, use ths instruction to exit the program.
// Java.type('java.lang.System').exit(1)

// Parameter parsing (script mode only; REPL defaults to [99] = run all)
let procSequences = [99]
if( typeof parameters !== 'undefined' && parameters.length > 1 ) {
  try {
    for (const param of parameters) {
      if (param.startsWith('procSequences')) {
        procSequences = param.split('=')[1].split(',').map(Number)
      }
    }
  } catch (error) {
    print('Error getting parameters: ' + error)
  }
}

// Resolve "run all" (99) to actual sequence list
const sequencesToRun = procSequences.includes(99) ? [200, 300] : procSequences

let errorsInETL = false

//################################################################################
// Opening DataBase Connections
//################################################################################

print(utils.getScriptDir())


utils.WriteToLog('******************       Opening DataBase Connections.      *******************')
Java.type('java.lang.System').exit(1)
let targetDBConn = null
let sourceDBConn = null

try {
  utils.WriteToLog('******************    Opening Target DataBase Connection.   *******************')
Java.type('java.lang.System').exit(1)
  targetDBConn = db.getSQLiteConnection(config.targetDBPath)

  utils.WriteToLog('*****************  Opening Target DataBase Connection Done.  ******************')
} catch (error) {
  utils.WriteToLog('**************** Error Opening Target DataBase Connection. ******************\n' + error)
  if (config.sendEmails) {
    SendEmail(config.emailRecipients,
      'Error with process run number: ' + processRunNumber,
      '<p><strong>Error opening target database connection, check logs.</strong></p>' + error)
  }
  throw new Error('Fatal: cannot open target database. Aborting.')
}

try {
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, 0, 0, 1, 0, 'ETL Process Start.')
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, 100, 0, 1, 0, 'Opening Data Source Connection.')

  sourceDBConn = db.getH2Connection(config.sourceDBPath, config.sourceDBUser, config.sourceDBPassword)

  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, 100, 0, 2, 0, 'Data Source Connected Successfully.')
} catch (error) {
  utils.WriteToLog('**************** Error Opening DataBase Connections. ******************\n' + error)
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, 100, 3, 3001, String(error))
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, 0, 3, 3001, String(error))
  if (config.sendEmails) {
    SendEmail(config.emailRecipients,
      'Source DB Conn Error, process run number: ' + processRunNumber,
      '<p><strong>Data Source Connection Error.</strong></p><p>' + error)
  }
  targetDBConn.close()
  throw new Error('Fatal: cannot open source database. Aborting.')
}


/*******************************************************************************
# Start processing ETL process sequences
********************************************************************************/
const sequenceMap = {
  200: 'lib/SitesCatalog.jss',
  300: 'lib/ProductionLineCatalog.jss'
}

for (const procSeq of sequencesToRun) {
  if (sequenceMap[procSeq]) {
    runSequence(procSeq, sequenceMap[procSeq])
  }
}


/*******************************************************************************
# Closing ETL
********************************************************************************/
if (errorsInETL) {
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, 0, 0, 3, 0, 'Error Ending ETL Process.')
  if (config.sendEmails) {
    SendEmail(config.emailRecipients,
      'Catalogs ETL Error with process run number: ' + processRunNumber,
      '<p><strong>Catalogs ETL process finished with errors, check logs.</strong></p>')
  }
} else {
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, 0, 0, 2, 0, 'Successfully Ending ETL Process.')
  if (config.sendEmails) {
    SendEmail(config.emailRecipients,
      'Catalogs ETL process done successfully, run number: ' + processRunNumber,
      '<p><strong>Catalogs ETL process done successfully.</strong></p>')
  }
}


/*******************************************************************************
# Closing DataBase Connections
********************************************************************************/
try { sourceDBConn.close() } catch (error) {
  utils.WriteToLog('Error closing Source DB Connection: ' + error)
}
try { targetDBConn.close() } catch (error) {
  utils.WriteToLog('Error closing Target DB Connection: ' + error)
}   


