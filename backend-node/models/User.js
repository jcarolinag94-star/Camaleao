const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: {type: String},
  email: {type: String, unique: true, sparse:true},
  password: {type: String},
  isAdultConfirmed: {type: Boolean, default:false},
  isSubscriber: {type: Boolean, default:false},
  subscriptionUntil: {type: Date, required:false},
  stripeCustomerId: {type: String, required:false},
  role: {type:String, enum:['user','admin'], default:'user'},
  createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('User', UserSchema);
