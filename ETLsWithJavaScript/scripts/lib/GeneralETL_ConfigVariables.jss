/*******************************************************************************
* GeneralETL_ConfigVariables.jss
*
* Variable values using in almost all ETL programs 
*
* How to call it:
* When ETL general libs is imported, the variables will be initialized.
* This config file must be loaded before project config. Example:
* load('../../../GeneralLibraries/GeneralETL_ConfigVariables.jss')  // 1st
* load('CatalogsConfig.jss')                                         // 2nd   
*
* Carlos Kassab
* 2026-October-23
********************************************************************************/

//smtpServer = "smtp.office365.com"
//smtpUser = "carlos.kassab@company.com"
//smtpPassword = "*******"

// Establish namespace
globalThis.config = globalThis.config || {}

// SMTP
globalThis.config.mailSmtpServer   = "smtp.gmail.com"
globalThis.config.mailSmtpUser     = "mymail@gmail.com"
globalThis.config.mailSmtpPassword = "ThePassw0rd"

// Shared defaults (overridable by project config)
globalThis.config.sendEmails       = false
globalThis.config.emailRecipients  = ""
globalThis.config.numDaysToKeepLogFiles = 8

