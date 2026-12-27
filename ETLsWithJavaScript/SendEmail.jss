/*******************************************************************************
* SendEmail.jss
* Function to send email alerts mainly to admins.
* Carlos Kassab
* 2025-August-20
* Updated for Jakarta Mail API 2.1.5 + Eclipse Angus Mail 2.0.5
*
* Requires these globals: mailSmtpServer, mailSmtpUser, mailSmtpPassword
********************************************************************************/

var SendEmail = function( mailRecipients, mailSubject, mailBody ) {

  var Properties = Java.type('java.util.Properties')
  var Session = Java.type('jakarta.mail.Session')
  var MimeMessage = Java.type('jakarta.mail.internet.MimeMessage')
  var InternetAddress = Java.type('jakarta.mail.internet.InternetAddress')
  var PasswordAuthentication = Java.type('jakarta.mail.PasswordAuthentication')
  var Message = Java.type('jakarta.mail.Message')
  var Transport = Java.type('jakarta.mail.Transport')

  try {

    // SMTP properties
    var props = new Properties()
    props.put("mail.smtp.host", mailSmtpServer)
    props.put("mail.smtp.auth", "true")
    props.put("mail.smtp.port", "587")
    props.put("mail.smtp.starttls.enable", "true")
    props.put("mail.smtp.starttls.required", "true"); // Fail instead of sending credentials unencrypted
    props.put("mail.smtp.ssl.protocols", "TLSv1.2 TLSv1.3")
    props.put("mail.smtp.connectiontimeout", "15000") // Timeouts in ms
    props.put("mail.smtp.timeout", "30000")
    props.put("mail.smtp.writetimeout", "30000")

    // Angus Mail checks the server certificate host name by default.
    // If the certificate does not match mailSmtpServer, use the right host name or:
    // props.put("mail.smtp.ssl.trust", mailSmtpServer);

    // Authenticator (must use Java.extend in GraalVM)
    var Authenticator = Java.extend( Java.type('jakarta.mail.Authenticator'), {
      getPasswordAuthentication: function() {
        return new PasswordAuthentication(mailSmtpUser, mailSmtpPassword)
      }
    })

    var session = Session.getInstance( props, new Authenticator() );

    // Create the email
    var message = new MimeMessage(session)
    message.setFrom( new InternetAddress(mailSmtpUser) )
    message.setRecipients( Message.RecipientType.TO, InternetAddress.parse(mailRecipients) )
    message.setSubject( mailSubject, "UTF-8" )
    message.setText( mailBody, "UTF-8" )

    // Send the email
    Transport.send(message)

  } catch( error ) {
    print("Error Sending Email, function 'SendEmail': " + error)
  }
}
