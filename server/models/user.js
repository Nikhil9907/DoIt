const mangoose = require('mongoose');

const userSchema = new mangoose.Schema({
  email: {type:String, required : true, unique : true},
  password : {type :String, required : true}
});

const User = mangoose.model('User', userSchema);

module.exports = User;