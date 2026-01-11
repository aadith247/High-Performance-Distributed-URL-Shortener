

import mongoose from 'mongoose';
const UrlSchema=new mongoose.Schema({
    original:String,
    short:String,
    clicks:{type : Number, default : 0}
});


export default mongoose.models.Url || mongoose.model('Url', UrlSchema);