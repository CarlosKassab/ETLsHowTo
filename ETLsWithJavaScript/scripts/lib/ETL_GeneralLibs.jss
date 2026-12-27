/*******************************************************************************
* ETL_GeneralLibs.jss
* Loading the collection of libraries used by ETL scripts
* Carlos Kassab
* 2025-August-20
********************************************************************************/

// This file must be loaded from the main ETL script of a project in this way:
// load('../lib/ETL_GeneralLibs.jss')

// Establish namespace
globalThis.utils = globalThis.utils || {}

load('../lib/GeneralETL_ConfigVariables.jss')

load('../lib/GetEventDateTime.jss')

load('../lib/WriteToFile.jss')

load('../lib/DataBaseConnections.jss')

load('../lib/WriteETLMSLog.jss')

load('../lib/SendEmail.jss')

load('../lib/RunETLSequence.jss')


globalThis.javaLibraries = globalThis.javaLibraries || {
  Files:              Java.type('java.nio.file.Files'),
  Paths:              Java.type('java.nio.file.Paths'),
  File:               Java.type('java.io.File'),
  FileWriter:         Java.type('java.io.FileWriter'),
  System:             Java.type('java.lang.System'),
  DateTimeFormatter:  Java.type('java.time.format.DateTimeFormatter'),
  LocalDateTime:      Java.type('java.time.LocalDateTime'),
  StandardOpenOption: Java.type('java.nio.file.StandardOpenOption'),
  DriverManager:      Java.type('java.sql.DriverManager'),
  Properties:         Java.type('java.util.Properties')
}


globalThis.utils.getScriptDir = function() {
  const { File } = globalThis.javaLibraries
  const scriptPath = new File("Catalogs.jss").getAbsolutePath()
  const lastSlash = Math.max(scriptPath.lastIndexOf('/'), scriptPath.lastIndexOf('\\'))
  return lastSlash >= 0 ? scriptPath.substring(0, lastSlash) : null
}