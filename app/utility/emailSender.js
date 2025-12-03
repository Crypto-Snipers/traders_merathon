// emailSender.js

const GRAPH_SCOPE = "https://graph.microsoft.com/.default";

const requiredEnv = (name) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const getEmailConfig = () => {
//   const clientId = requiredEnv("MS_GRAPH_CLIENT_ID");
//   const tenantId = requiredEnv("MS_GRAPH_TENANT_ID");
//   const clientSecret = requiredEnv("MS_GRAPH_CLIENT_SECRET");
//   const senderEmail = requiredEnv("MS_GRAPH_SENDER_EMAIL");
//   const defaultRecipient = process.env.MS_GRAPH_DEFAULT_RECIPIENT_EMAIL || senderEmail;
const clientId = "357c52d4-47da-4084-997a-d89e3f7415a9"
const tenantId = "af219ace-e6c6-48f7-af6c-a7b8aecd7052"
const clientSecret = "lTa8Q~4V1pnOs3l6cbO.LFGsvgKjpajJAcB99cUR"
const senderEmail = "admission@aspirenowglobal.com"
const defaultRecipient = "abhyaa.sharma@aspirenowglobal.com"

  return {
    clientId,
    tenantId,
    clientSecret,
    senderEmail,
    defaultRecipient,
  };
};

const getAccessToken = async ({ clientId, tenantId, clientSecret }) => {
  const tokenUrl = `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`;

  const params = new URLSearchParams();
  params.append("client_id", clientId);
  params.append("client_secret", clientSecret);
  params.append("scope", GRAPH_SCOPE);
  params.append("grant_type", "client_credentials");

  const response = await fetch(tokenUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to obtain access token (${response.status}): ${errorText}`);
  }

  const tokenData = await response.json();
  return tokenData.access_token;
};

export async function sendEmail(subject, htmlBody, toEmail) {
  if (!subject) {
    throw new Error("Email subject is required");
  }

  const config = getEmailConfig();
  const recipient = toEmail || config.defaultRecipient;

  const accessToken = await getAccessToken(config);

  const emailPayload = {
    message: {
      subject,
      body: {
        contentType: "HTML",
        content: htmlBody,
      },
      toRecipients: [
        {
          emailAddress: {
            address: recipient,
          },
        },
      ],
      from: {
        emailAddress: {
          address: config.senderEmail,
        },
      },
    },
    saveToSentItems: true,
  };

  const graphUrl = `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(
    config.senderEmail,
  )}/sendMail`;

  const response = await fetch(graphUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(emailPayload),
  });

  if (response.status === 202) {
    return true;
  }

  const errorText = await response.text();
  throw new Error(`Failed to send email (${response.status}): ${errorText}`);
}