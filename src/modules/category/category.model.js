// const { Schema, Types, model } = require("mongoose");

// const CategorySchema = new Schema(
//   {
//     name: { type: String, required: true },
//     slug: { type: String, required: true, index: true },
//     icon: { type: String, required: true },
//     parent: { type: Types.ObjectId, ref: "Category", required: false },
//     parents: {
//       type: [Types.ObjectId],
//       ref: "Category",
//       required: false,
//       default: [],
//     },
//   },
//   {
//     versionKey: false,
//     id: false,
//     toJSON: { virtuals: true },
//   },
// );

// CategorySchema.virtual("children", {
//   ref: "Category",
//   localField: "_id",
//   foreignField: "parent",
// });

// function autoPopulate(next) {
//   this.populate([{ path: "children" }]);
//   next();
// }

// CategorySchema.pre("find", autoPopulate).pre("findOne", autoPopulate);

// const CategoryModel = model("category", CategorySchema);

// module.exports = CategoryModel;

const { Schema, model } = require("mongoose");

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    icon: { type: String, required: true },
    parent: { type: Schema.Types.ObjectId, ref: "Category", index: true },
    parents: [{ type: Schema.Types.ObjectId, ref: "Category", index: true }],
  },
  {
    versionKey: false,
    id: false,
    timestamps: true,
    toJSON: { virtuals: true },
  },
);

CategorySchema.virtual("children", {
  ref: "Category",
  localField: "_id",
  foreignField: "parent",
});

CategorySchema.pre(["find", "findOne"], function () {
  if (this.getOptions().skipChildren) return;
  this.populate("children");
});

const CategoryModel = model("Category", CategorySchema);

module.exports = CategoryModel;
