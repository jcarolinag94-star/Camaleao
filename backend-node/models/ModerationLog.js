const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ModerationLogSchema = new Schema({
  post: {type: Schema.Types.ObjectId, ref:'Post'},
  moderator: {type: Schema.Types.ObjectId, ref:'User'},
  action: {type: String},
  note: {type: String},
  createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('ModerationLog', ModerationLogSchema);
