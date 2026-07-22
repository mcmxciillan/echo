import type { Communication } from "fhir/r4";
import mongoose from "mongoose";
import { mapMessageToCommunication } from "@/lib/fhir-mapper";

export interface IMessage extends mongoose.Document {
	sender: mongoose.Schema.Types.ObjectId;
	recipient: mongoose.Schema.Types.ObjectId;
	content: string;
	read: boolean;
	createdAt: Date;
	toFHIR(): Communication;
}

const MessageSchema = new mongoose.Schema<IMessage>({
	sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
	recipient: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
		required: true,
	},
	content: { type: String, required: true },
	read: { type: Boolean, default: false },
	createdAt: { type: Date, default: Date.now },
});

MessageSchema.methods.toFHIR = function () {
	return mapMessageToCommunication(this);
};

export default mongoose.models.Message ||
	mongoose.model<IMessage>("Message", MessageSchema);
