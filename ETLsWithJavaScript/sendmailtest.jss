/*******************************************************************************
* sendmailtest.jss
* Test script for SendEmail.jss
*
* Using Gmail
* Gmail's server is smtp.gmail.com on port 587 with STARTTLS. 
* Google no longer accepts your normal password for SMTP, so you need an app password:
*
* - Turn on 2-Step Verification in your Google Account (Security settings).
* - Create an app password in your Google Account. It is 16 characters, so enter it without spaces.
* From Google help:
* 1. In the top-right corner of your Gmail screen, click your profile picture (or initial).
* 2. Click the Manage your Google Account button right below your email address. This opens your account settings in a new browser tab.
* 3. Follow the steps from there:
*	• Click Security on the left menu.
*	• Turn on 2-Step Verification under "How you sign in to Google."
*	• Once it's on, use the Search Google Account bar at the very top of that page and type "App passwords" to jump straight to the generator.
*
* Script sendemailtest.jss Usage:
* Open Linux terminal, then do:
*   export MAIL_SMTP_SERVER=smtp.gmail.com
*   export MAIL_SMTP_USER=ckassab@pm.me
*   // read password from console and assign it to variable MAIL_SMTP_PASSWORD ===>>>ezkeuhytkgsuxwrt
*   read -s -p "App password: " MAIL_SMTP_PASSWORD; export MAIL_SMTP_PASSWORD
*   java -jar target/jss-1.2.jar sendmailtest.jss recipient@example.com[,other@example.com]
*
* Test 1 sends a real email (check the inbox of the recipient).
* Test 2 uses an invalid SMTP host and must report an error, proving
* the error handling of SendEmail works.
********************************************************************************/

var System = Java.type('java.lang.System')

// Credentials come from the environment, never hardcode passwords in scripts
var mailSmtpServer = String( System.getenv("MAIL_SMTP_SERVER") )
var mailSmtpUser = String( System.getenv("MAIL_SMTP_USER") )
var mailSmtpPassword = String( System.getenv("MAIL_SMTP_PASSWORD") )

// parameters[0] is this script, parameters[1] is the recipient list
var testRecipients = parameters.length > 1 ? String(parameters[1]) : null

if( !testRecipients || mailSmtpServer == "null" || mailSmtpUser == "null" || mailSmtpPassword == "null" ) {
  print("Usage: set MAIL_SMTP_SERVER, MAIL_SMTP_USER and MAIL_SMTP_PASSWORD, then run:")
  print("  java -jar target/jss-1.2.jar sendmailtest.jss recipient@example.com")
  throw new Error("Missing parameters or environment variables")
}

load("SendEmail.jss") // Resolved from the current directory

// SendEmail catches its own errors and prints them, so capture print() to detect failures
var originalPrint = print;
var printed = [];
print = function(text) {
  printed.push(String(text));
  originalPrint(text);
};

var failures = 0;

function check( name, condition ) {
  if( condition ) {
    originalPrint("PASS: " + name);
  } else {
    originalPrint("FAIL: " + name);
    failures++;
  }
}

// Test 1: real send
printed = [];
SendEmail(
  testRecipients,
  "jss SendEmail test " + new Date().toISOString(),
  "This is a test from sendmailtest.jss.\nAccents/UTF-8: áéíóú ñ ¿¡ €\nIf you read this correctly, SendEmail works."
);
check( "Test 1: email sent without errors", printed.length == 0 );

// Test 2: invalid SMTP host must produce an error message and must not throw
var realServer = mailSmtpServer;
mailSmtpServer = "invalid.invalid";
printed = [];
var threw = false;

try {
  SendEmail( testRecipients, "jss SendEmail failure test", "This email must never be delivered." );
} catch( error ) {
  threw = true;
}

mailSmtpServer = realServer;
check( "Test 2: invalid host reported an error", printed.length == 1 && printed[0].indexOf("Error Sending Email") == 0 );
check( "Test 2: SendEmail did not throw", !threw );

originalPrint( failures == 0 ? "\nAll tests passed. Now confirm the email arrived in the inbox." : "\n" + failures + " test(s) FAILED." );
