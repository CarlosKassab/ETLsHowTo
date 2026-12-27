/*******************************************************************************
* DataBaseConnections.jss
* Functions to initialize database connections.
* 
* JDBC libraries needed:
* SQLite: https://github.com/xerial/sqlite-jdbc/releases/download/3.50.3.0/sqlite-jdbc-3.50.3.0.jar
* H2: https://h2database.com/html/main.html, download and extract the all platforms zip, copy file h2/bin/h2-2.3.232.jar
* Optional: https://db.apache.org/derby/derby_downloads.html, https://jdbc.postgresql.org/download/
*
* Carlos Kassab
* 2026-October-23
********************************************************************************/

// Establish namespace
globalThis.db = globalThis.db || {}


// Private helper — all the shared logic lives here
const db_connect = function(url, user, password) {
  const { DriverManager, Properties } = globalThis.javaLibraries
  const properties = new Properties()
  if( user ) properties.setProperty('user', user)
  if( password ) properties.setProperty('password', password)
  try {
    return DriverManager.getConnection(url, properties)
  } catch( error ) {
    print('Error connecting to ' + url + ': ' + error)
    throw error
  }
}


globalThis.db.getSQLiteConnection = function(dbPath) {
  return db_connect('jdbc:sqlite:' + dbPath)
}


globalThis.db.getH2Connection = function(dbPath, user, password) {
  return db_connect('jdbc:h2:' + dbPath + ';AUTO_SERVER=TRUE', user, password)
}


globalThis.db.getPostgreSQLConnection = function(server, port, dbName, user, password) {
  return db_connect('jdbc:postgresql://' + server + ':' + port + '/' + dbName, user, password)
}


globalThis.db.getDerbyConnection = function(server, port, dbName) {
  return db_connect('jdbc:derby://' + server + ':' + port + '/' + dbName + ';create=false')
}


globalThis.db.getOracleConnection = function(server, port, dbName, user, password) {
  return db_connect('jdbc:oracle:thin:@' + server + ':' + port + '/' + dbName, user, password)
}  


