/*******************************************************************************
#* SitesCatalog.jss
#* Sites Catalog
#* Carlos Kassab
#* 2026-October-23
********************************************************************************/

const { utils } = globalThis


/*******************************************************************************
 This function may be called to execute any code before the sql query for data
 extraction.
********************************************************************************/
const BeforeDataExtract = function(srcConn, trgtConn, procRunNum, projectID, procNum) {
  try {
    print('Do something and return a value.')
    return 3333
  } catch (error) {
    print('Cannot run process: ' + error)
    return false
  }
}


/*******************************************************************************
 This function is to extract data from source database, sites catalog table by
 executing the select query in queries script.
********************************************************************************/
const DataExtract = function(srcConn, trgtConn, procRunNum, projectID, procNum, getDataQuery) {
  try {
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procNum, 210, 1, 0, '')
    const stmt = srcConn.prepareStatement(getDataQuery)
    const sourceData = stmt.executeQuery()
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procNum, 210, 2, 0, '')
    return sourceData
  } catch (error) {
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procNum, 210, 3, 3003, 'Error reading sites catalog: ' + error)
    return false
  }
}


/*******************************************************************************
* Process data after data was read from source DB.
********************************************************************************/
const AfterDataExtract = function(dataExtracted, trgtConn, procRunNum, projectID, procId, deleteQuery) {
  // Truncate Table on Target DB.
  try {
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procId, 215, 1, 0, '')
    const truncateStmt = trgtConn.createStatement()
    truncateStmt.execute(deleteQuery)
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procId, 215, 2, 0, '')
  } catch (error) {
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procId, 215, 3, 3003, 'Error truncating CAT_Sites table: ' + error)
    return false
  }

  // Insert New Data Into Target Table.
  try {
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procId, 220, 1, 0, '')
    const insertStmt = trgtConn.prepareStatement(
      "INSERT INTO CAT_Sites (SiteID, Site, Description) VALUES(?, ?, ?)"
    )
    while (dataExtracted.next()) {
      insertStmt.setString(1, dataExtracted.getString(1))
      insertStmt.setString(2, dataExtracted.getString(2))
      insertStmt.setString(3, dataExtracted.getString(3))
      insertStmt.addBatch()
    }
    insertStmt.executeBatch()
    insertStmt.close()
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procId, 220, 2, 0, '')
    return true
  } catch (error) {
    utils.WriteETLMSLog(trgtConn, procRunNum, projectID, procId, 220, 3, 3003, 'Error inserting into CAT_Sites table: ' + error)
    return false
  }
}


/*******************************************************************************
* After Loading This File, Call This function to process data.
* Exposed on globalThis so the parent script can call it after load().
********************************************************************************/
globalThis.MainProcess = function(srcConn, trgtConn, procRunNum, projectID, procId) {
  try {
    load('../Queries/SitesQueries.jss')

    const dataExtracted = DataExtract(srcConn, trgtConn, procRunNum, projectID, procId, selectQuery)
    if (dataExtracted === false) return false

    if (!AfterDataExtract(dataExtracted, trgtConn, procRunNum, projectID, procId, truncateQuery)) return false

    return true
  } catch (error) {
    print('Cannot read sites query data: ' + error)
    return false
  }
}   