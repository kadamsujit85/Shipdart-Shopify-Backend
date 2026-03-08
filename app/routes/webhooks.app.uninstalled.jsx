import { authenticate } from "../shopify.server";
import db from "../db.server";
import jwt from 'jsonwebtoken';

export const action = async ({ request }) => {
  const { shop, session, topic } = await authenticate.webhook(request);

  console.log(`Received ${topic} webhook for ${shop}`);

  // Webhook requests can trigger multiple times and after an app has already been uninstalled.
  // If this webhook already ran, the session may have been deleted previously.
  try{
    if (session) {
        await db.session.deleteMany({ where: { shop } });
        var data = {
          "SHOP_NAME": shop,
      }
      var expiresIn = '1h'
      data = JSON.stringify(data);
    
      jwt.sign({ data }, "505015e6892fics0qu54jBFhsv25gwHUZQHnSDd2Av2TnH7DW0wIDAQABo4ICPjCCAjowjfdbfisbisibfisbfisbfdisbdbfisdisDgYDVR0PAQH/BAQDAgWgMB0GA1UdJQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSkiCoQJwkaCB49koHoLc9DaW7gVTAfBgNVHSMEGDAWgBTFz0ak6vTDwHpslcQtsF6SLybjuTBXBggrBgEFBQcBAQRLMEkwIgYIKwYBBQUHMAGGFmh0dHA6Ly9yMTEuby5sZW5jci5vcmcwIwYIKwYBBQUHMAKGF2h0dHA6Ly9yMTEuaS5sZW5jci5vcmcvMEcGA1UdEQRAMD6CG3BpY2t1cGthcnQucGlja3Vwa2FydC5jby5pboIfd3d3LnBpY2t1cGthcnQucGlja3Vwa2FydC5jby5pbjATBgNVHSAEDDAKMAgGBmeBDAECATCCAQIGCisGAQQB1nkCBAIEgfMEgfAA7gB1AObSMWNAd4zBEEEG13G5zsHSQPaWhIb7uocyHf0eN45QAAABlIg7v04AAAQDAEYwRAIgHhbRKAU45CcbO6pyThjgaySbklLaffdwViHuEnR9UhACIBSigHbTF+AVuEVuTjs7dqeEG80vvGmUPNdXaGPULvuMAHUAE0rfGrWYQgl4DG/vTHqRpBa3I0nOWFdq367ap8Kr4CIAAAGUiDvADAAABAMARjBEAiBExfr0PzJpbgjYEPK3p9QRnDAVoTt4U4Oaubtr6bQ1AAIgdig9oKamNr7Qy/FmAskMknk+3T1CzRnOayFNslGe4v4wDQYJKoZIhvcNAQELBQADggEBAFOB12o83fed9fa74be9d910db987e2371ff7aba2521b6c433b09af1c7038ainfc487nciw87eg87w79a9nc7ewn7cwo78cne8n8", { expiresIn }, async (error, token) => {
          if (error) {
              console.log(error);
          }
          else {
              await fetch("https://admin.shipdartexpress.com:9445/uninstallShopifyChannel", {
                  method: "POST",
                  headers: {
                      "Content-Type": "application/json",
                      "token": token
                  }
              });
              console.log("✅ Shop uninstall api hit to backend API");
              return new Response();
          }
      });
      }
  }catch(error){
    console.log("Webhook Uninstall", error);
  }
  
  return new Response();
};
