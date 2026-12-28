CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, at INTEGER NOT NULL, mailed INTEGER DEFAULT 0, note TEXT);
CREATE TABLE IF NOT EXISTS links(id TEXT PRIMARY KEY, label TEXT NOT NULL, url TEXT NOT NULL, pos INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS settings(id TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS robots(id INTEGER PRIMARY KEY, color INTEGER NOT NULL, hello INTEGER NOT NULL, at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS scores(id INTEGER PRIMARY KEY, tag TEXT NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS counts(id TEXT PRIMARY KEY, n INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS hits(id TEXT NOT NULL, hour INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(id,hour));
CREATE INDEX IF NOT EXISTS scores_ms ON scores(ms);
INSERT OR IGNORE INTO links VALUES('linkedin','LinkedIn','https://www.linkedin.com/in/rishabh-gotawat-294b60330/',1),('github','GitHub','https://github.com/TRGCODES',2),('kaggle','Kaggle','https://www.kaggle.com/rishabhgotawat',3),('leetcode','LeetCode','https://leetcode.com/u/WFDDSZv9uA/',4),('instagram','Instagram','https://www.instagram.com/rishabhgotawat/',5);
CREATE TABLE IF NOT EXISTS feedback(id INTEGER PRIMARY KEY, name TEXT, text TEXT NOT NULL, at INTEGER NOT NULL, rating INTEGER, liked TEXT, handled TEXT, outcome TEXT);
-- INSERT INTO settings VALUES('mailkey','your Web3Forms access key'); -- emails a copy of each message
CREATE TABLE IF NOT EXISTS visits(day TEXT NOT NULL, page TEXT NOT NULL, src TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(day,page,src)); -- totals per day; page 'people' counts different visitors
CREATE TABLE IF NOT EXISTS browsers(id TEXT PRIMARY KEY, first TEXT NOT NULL, last TEXT NOT NULL, days INTEGER NOT NULL, own INTEGER NOT NULL DEFAULT 0); -- one row per visiting browser: scrambled random ID, first and last day, days visited; own=1 is the owner's, left out of every count
CREATE TABLE IF NOT EXISTS did(day TEXT NOT NULL, id TEXT NOT NULL, what TEXT NOT NULL, PRIMARY KEY(day,id,what)); -- what each browser used that day, kept 90 days
