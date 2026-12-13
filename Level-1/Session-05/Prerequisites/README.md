# Session 05 Prerequisites: Installing MongoDB

**MSP Backend / Node.js Committee — Session 05: MongoDB + Mongoose + Validation**

Install **one** of these before the session (both is best):

- **Part 1:** MongoDB installed on your own computer (Windows or Linux)
- **Part 2:** MongoDB Atlas, the free cloud version (works on any system)

---

## Part 1: Install MongoDB Locally

### Windows

1. Open <https://www.mongodb.com/try/download/community>.
2. Choose the latest **Version**, **Platform: Windows**, **Package: msi**, then click **Download**.
3. Run the `.msi` file and choose **Complete** setup.
4. On the **Service Configuration** screen, keep **Install MongoDB as a Service** ticked (Run as Network Service user).
5. Keep **Install MongoDB Compass** ticked (the graphical tool), then finish the installer.




Local connection string (for your `.env`):

```
MONGO_URI=mongodb://127.0.0.1:27017/events_db
```

### Linux (Ubuntu)

These steps are for Ubuntu 22.04 (`jammy`). For Ubuntu 24.04 replace `jammy` with `noble`. The version number (`8.0`) changes over time, so confirm the current one in the official guide: <https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-ubuntu/>

1. Install the required tools:

```bash
sudo apt-get install -y gnupg curl
```

2. Import the MongoDB public key:

```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor
```

3. Add the MongoDB repository:

```bash
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/8.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list
```

4. Install MongoDB (this also installs `mongosh`):

```bash
sudo apt-get update
sudo apt-get install -y mongodb-org
```

5. Start MongoDB and make it start on boot:

```bash
sudo systemctl start mongod
sudo systemctl enable mongod
sudo systemctl status mongod     # should say "active (running)"
```

6. Open the shell:

```bash
mongosh
```

Stop the service with `sudo systemctl stop mongod`.

Local connection string (for your `.env`):

```
MONGO_URI=mongodb://127.0.0.1:27017/events_db
```

---

## Part 2: MongoDB Atlas (Cloud)

Atlas has a **free tier (M0)**. The steps are the same on Windows and Linux because it runs in the browser. Button names may change slightly over time.

### 1. Create the account

1. Go to <https://www.mongodb.com/cloud/atlas/register>.
2. Sign up with email and password, or with **Google / GitHub**.
3. Verify your email if asked.

### 2. Create a free cluster

1. Click **Create** (or **Build a Database**).
2. Choose **M0 Free**.
3. Choose a cloud provider and a region close to you.
4. Keep the name `Cluster0` and click **Create Deployment**.

### 3. Create a database user

This is the username and password your **code** uses. It is not your Atlas login.

1. Go to **Security → Database Access → Add New Database User**.
2. Choose **Password** authentication and enter a username and password. Use only letters and numbers to avoid problems in the connection string.
3. Privileges: **Read and write to any database**.
4. Click **Add User**.

### 4. Allow network access

1. Go to **Security → Network Access → Add IP Address**.
2. Click **Add Current IP Address**, then **Confirm**.


### 5. Get the connection string

1. Go to **Database → your cluster → Connect → Drivers**.
2. Select **Node.js** and copy the connection string:

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

3. Replace `<username>` and `<password>` with your database user, and add your database name after `.net/`:

```
mongodb+srv://myuser:myPass123@cluster0.xxxxx.mongodb.net/events_db?retryWrites=true&w=majority
```

### 6. Save it in `.env`

```
MONGO_URI=mongodb+srv://myuser:myPass123@cluster0.xxxxx.mongodb.net/events_db?retryWrites=true&w=majority
PORT=3000
```

Add `.env` to your `.gitignore` and never push it to GitHub.

---

