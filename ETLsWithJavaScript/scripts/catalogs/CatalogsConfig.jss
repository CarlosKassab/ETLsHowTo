/*******************************************************************************
* CatalogsConfig.jss
* Initial Parameters for program Catalogs.jss
* Carlos Kassab
* 2026-October-21
********************************************************************************/

// Merge project-specific values into global config
Object.assign(globalThis.config, {
  LogFilePath:       'log/catalogs.log',
  MaxLogSizeBytes:   3 * 1024 * 1024,
  sourceDBPath:      '../data/SourceDB/SourceDB.h2',
  sourceDBUser:      'sa',
  sourceDBPassword:  '',
  targetDBPath:      '../data/TargetDB/TargetDB.sqlite',
  sendEmails:        false,
  emailRecipients:   'carlos.kassab@company.com',
  numDaysToKeepLogFiles: 8,
  projectCode:       1
})

// Freeze after all configs are merged
Object.freeze(globalThis.config)


/* CONFIG VALUES EXPLANATION
  logsFolder:'../Log/', // Path to log files
  MaxLogSizeBytes: 3 * 1024 * 1024, // If reached 3 MB, clean log and restart it.

  sourceDBPath:'/home/ckassab/Development/ETLs/ETLsHowTo/ETLsWithJavaScript/Data/SourceDB/SourceDB.h2', // Full path to H2 database.
  sourceDBUser:'sa',
  sourceDBPassword:'',

  targetDBPath:'/home/ckassab/Development/ETLs/ETLsHowTo/ETLsWithJavaScript/Data/TargetDB/TargetDB.sqlite', // Full path to SQLite database.
  
  sendEmails:true, // true or false
  emailRecipients:'carlos.kassab@company.com', // Admins' email addresses, separated by comma.

  numDaysToKeepLogFiles:8,

  // Project and processes values.
  projectCode:1 // General data, must be a record in table ETLMS_Projects on TargetDB.sqlite

*/