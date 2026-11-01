import mongoose, { Document, Schema } from 'mongoose';

export interface IAdminSettingDocument extends Document {
  key: string;
  value: any;
  description?: string;
  updatedAt: Date;
}

const AdminSettingSchema = new Schema<IAdminSettingDocument>(
  {
    key: { type: String, required: true, unique: true, index: true },
    value: { type: Schema.Types.Mixed, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

export const AdminSetting = mongoose.model<IAdminSettingDocument>('AdminSetting', AdminSettingSchema);

