const mysql=require('mysql2')
const connection=mysql.createConnection(
    {
        host:'localhost',
        user:'root',
        password:'',
        database:'esrukira'
    }
);
connection.connect((err)=>{
    if(err)throw err;
    console.log("mysql is connected");
}

);
module.exports=connection;
