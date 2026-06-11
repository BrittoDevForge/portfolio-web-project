import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  email: { type: String, required: true }
});
const Model = mongoose.model('TestSchema', schema);

async function test() {
  await mongoose.connect('mongodb://127.0.0.1:27017/portfolio');
  try {
    const res = await Model.findOneAndUpdate({}, { $set: { email: '' } }, { new: true });
    console.log('Update success', res);
  } catch (e) {
    console.log('Update error', e.message);
  }
  process.exit(0);
}
test();
