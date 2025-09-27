import mongoose from 'mongoose';

const Connection = async (username,password) => {
    const URL =`mongodb+srv://mrsingh99653_db_user:rH3Z7SRrJCltB5K3@cluster0.l6aw72r.mongodb.net/`
    
    try {
        await mongoose.connect(URL, { useNewUrlParser: true })
        console.log('Database connected successfully');
    } catch (error) {
        console.log('Error while connecting to the database ', error);
    }
};

export default Connection;