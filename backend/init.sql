DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS servers CASCADE;
DROP TABLE IF EXISTS server_users CASCADE;
DROP TABLE IF EXISTS channels CASCADE;
DROP TABLE IF EXISTS messages CASCADE; 

CREATE TABLE users (id SERIAL PRIMARY KEY, username TEXT UNIQUE, password TEXT CHECK(length(password) >= 6), avatar_url TEXT, created TIMESTAMP DEFAULT NOW()); 
INSERT INTO users (username, password) VALUES ('amanda', 'chipsss');
INSERT INTO users (username, password) VALUES ('panos', 'chipsss');

CREATE TABLE servers (id SERIAL PRIMARY KEY, name TEXT, owner_id INT REFERENCES users(id), created TIMESTAMP DEFAULT NOW()); 
INSERT INTO servers (name, owner_id) VALUES ('gaming', 1);
INSERT INTO servers (name, owner_id) VALUES ('coding', 2);

CREATE TABLE server_users (server_id INT REFERENCES servers(id), user_id INT REFERENCES users(id), joined TIMESTAMP DEFAULT NOW(), PRIMARY KEY (user_id, server_id)); 
INSERT INTO server_users VALUES (1, 1);
INSERT INTO server_users VALUES (1, 2);

CREATE TABLE channels (id SERIAL PRIMARY KEY, name TEXT, server_id INT REFERENCES servers(id), created TIMESTAMP DEFAULT NOW());
INSERT INTO channels (name, server_id) VALUES ('text Channel', 1);
INSERT INTO channels (name, server_id) VALUES ('other Channel', 1);
INSERT INTO channels (name, server_id) VALUES ('text channel', 2);

CREATE TABLE messages (id SERIAL PRIMARY KEY, content TEXT, channel_id INT REFERENCES channels(id), user_id INT REFERENCES users(id), created TIMESTAMP DEFAULT NOW()); 
