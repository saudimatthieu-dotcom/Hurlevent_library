import { localeString, localeText } from "./localeString";
import { openingDay } from "./openingDay";
import { event } from "./event";
import { pick } from "./pick";
import { siteSettings } from "./siteSettings";

// Object types first (used inside documents), then the documents the booksellers create
export const schemaTypes = [localeString, localeText, openingDay, event, pick, siteSettings];
