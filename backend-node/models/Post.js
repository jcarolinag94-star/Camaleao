const mongoose = require('mongoose');
const PostSchema = new mongoose.Schema({
  authorName: {type: String, default:'Anônimo'},
  authorId: {type: mongoose.Schema.Types.ObjectId, ref:'User', required:false},
  title: {type: String},
  content: {type: String},
  category: {type: String},
  isAdult: {type: Boolean, default:false},
  approved: {type: Boolean, default:false},
  flagged: {type: Boolean, default:false},
  createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('Post', PostSchema);
