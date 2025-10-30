const { MongoClient, ServerApiVersion } = require("mongodb");

const dbUrl = "mongodb+srv://mandaragowda:Mandara123@cluster0.74qed.mongodb.net/?appName=Cluster0";

const client = new MongoClient(dbUrl, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function addProfessor() {
    const database = client.db("College");  
    const profCollection = database.collection("professors");

    const professors = [
        { name:"suma", email:"suma@gmail.com", age:24, salary:50000, dept:"CSE", usn:"101", phone:9876543210 },
        { name:"suresh", email:"suresh@gmail.com", age:30, salary:80000, dept:"ISE",usn:"102", phone:9876547810 },
        { name:"nagu", email:"nagu@gmail.com", age:27, salary:67000, dept:"ECE",usn:"103", phone:9868547810 },
        { name:"chetana", email:"chetana@gmail.com", age:24, salary:50000, dept:"CSE",usn:"104",phone:8976547810 },
        { name:"megha", email:"megha@gmail.com", age:26, salary:50000, dept:"CSE", phone:9876576810 },
        { name:"patlu", email:"patlu@gmail.com", age:20, salary:8000, dept:"RAE", phone:9076547810 },
        { name:"subbu", email:"subbu@gmail.com", age:30, salary:800, dept:"CAE", phone:9876547980 },
        { name:"raj", email:"raj@gmail.com", age:30, salary:90000, dept:"ISE", phone:9877647810 }
    ];

    await profCollection.insertMany(professors);
    console.log("Professors inserted ✅");
}

async function professorList() {
    const database = client.db("College");
    const profCollection = database.collection("professors");

    const result = await profCollection.updateOne(
        { name: "suma" },
        { $set: { salary: 300000 } }
    );

    console.log("Update Result:", result);
}

async function run() {
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");

        // Run only once to avoid duplicate inserts:
        // await addProfessor();

        await professorList();

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
        console.log("Connection closed");
    }
}

run();
