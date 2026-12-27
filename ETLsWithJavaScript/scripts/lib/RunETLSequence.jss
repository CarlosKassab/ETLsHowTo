/*******************************************************************************
#* RunETLSequence.jss
#* Runs an ETL Sequence, With File Logging, or ETL Monitoring System Log
#* Carlos Kassab
#* 2026-October-23
********************************************************************************/

// Establish namespace
globalThis.utils = globalThis.utils || {}

/*******************************************************************************
# Run one ETL sequence With File Logging
********************************************************************************/
globalThis.utils.runETLsequence = function(procSeq, catalogFile) {
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, 0, 1, 0, '')
  try {
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 5, 1, 0, '')
    load(catalogFile)
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 5, 2, 0, '')

    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 6, 1, 0, '')
    if (MainProcess(sourceDBConn, targetDBConn, processRunNumber, config.projectCode, procSeq)) {
      utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 6, 2, 0, '')
      utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, 0, 2, 0, '')
    } else {
      utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 6, 3, 3002, '')
      errorsInETL = true
    }
  } catch (error) {
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 5, 3, 3002, '')
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, 0, 3, 3003, 'ETL Library Cannot be Imported')
    errorsInETL = true
  }
}



/*******************************************************************************
# Run one ETL sequence With ETL Monitoring System Log
********************************************************************************/
globalThis.utils.runETLSequenceMS = function(procSeq, catalogFile) {
  utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, 0, 1, 0, '')
  try {
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 5, 1, 0, '')
    load(catalogFile)
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 5, 2, 0, '')

    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 6, 1, 0, '')
    if (MainProcess(sourceDBConn, targetDBConn, processRunNumber, config.projectCode, procSeq)) {
      utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 6, 2, 0, '')
      utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, 0, 2, 0, '')
    } else {
      utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 6, 3, 3002, '')
      errorsInETL = true
    }
  } catch (error) {
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, procSeq + 5, 3, 3002, '')
    utils.WriteETLMSLog(targetDBConn, processRunNumber, config.projectCode, procSeq, 0, 3, 3003, 'ETL Library Cannot be Imported')
    errorsInETL = true
  }
}

