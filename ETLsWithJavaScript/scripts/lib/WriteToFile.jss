/*******************************************************************************
* WriteToFile.jss
* Write text to file.
* Carlos Kassab
* 2025-August-20
********************************************************************************/

// Establish namespace
globalThis.utils = globalThis.utils || {}

globalThis.utils.WriteToTextFile = function(textToWrite, fileName) {
  const { FileWriter } = globalThis.javaLibraries
  let writer = null
  try {
    writer = new FileWriter(fileName, true) // Set File Name in append mode
    writer.write(textToWrite + "\n")
  } catch( error ) {
    print("Error writing to file " + fileName + ": " + error)
    throw error
  } finally {
    if( writer !== null ) writer.close() // Close the writer to flush the data
  }
}


globalThis.utils.WriteToLog = function(textToWrite) {
  const { Files, System, Paths, DateTimeFormatter, LocalDateTime, StandardOpenOption } = globalThis.javaLibraries
  const { LogFilePath, MaxLogSizeBytes } = globalThis.config   

  const LogDateFormatter = DateTimeFormatter.ofPattern('yyyy-MM-dd HH:mm:ss')
  const LogFileFullPath = utils.getScriptDir() + "/" + LogFilePath
  const javaFilePath = Paths.get(LogFileFullPath)
  const line = '[' + LocalDateTime.now().format(LogDateFormatter) + '] ' + textToWrite + System.lineSeparator()

  try {
    if( Files.exists(javaFilePath) && Files.size(javaFilePath) >= MaxLogSizeBytes )
      Files.deleteIfExists(javaFilePath)

    Files.writeString(
      javaFilePath,
      line,
      StandardOpenOption.CREATE,
      StandardOpenOption.APPEND
    )
  } catch( error ) { 
    print("Error writing to file " + javaFilePath.toString() + ": " + error)
    throw error
  }
}
