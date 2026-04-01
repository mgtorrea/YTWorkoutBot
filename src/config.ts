import env from "env-var";

export const config = {
	NODE_ENV: env
		.get("NODE_ENV")
		.default("development")
		.asEnum(["production", "test", "development"]),
	BOT_TOKEN: env.get("BOT_TOKEN").required().asString(),
	GOOGLE_SERVICE_ACCOUNT_EMAIL: env.get("GOOGLE_SERVICE_ACCOUNT_EMAIL").required().asString(),
	GOOGLE_PRIVATE_KEY: env.get("GOOGLE_PRIVATE_KEY").required().asString(),
	GOOGLE_SPREADSHEET_ID: env.get("GOOGLE_SPREADSHEET_ID").required().asString(),
	TELEGRAM_ALLOWED_USER_NAME: env.get("TELEGRAM_ALLOWED_USER_NAME").required().asString()
}
