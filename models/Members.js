import { Schema, model } from "mongoose";

const MemberSchema = new Schema({
  name: { type: String, require: true },
  lastname: { type: String, require: true },
  position: { type: String, require: true },
  createdOn: { type: Date, default: new Date().getTime() },
});

export const Member = model("Member", MemberSchema);

// collections named members --> member documents
