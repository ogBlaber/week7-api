const mongoose = require ('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Database connected!');
    } catch (error) {
        console.error('Database connection failed');
        process.exit(1);
    }
};

module.exports = connectDb;
