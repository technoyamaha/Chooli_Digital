const { Sequelize } = require("sequelize");
const config = require("../config/database");

const env = process.env.NODE_ENV || "development";
const dbConfig = config[env];

// Initialize Sequelize
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
    pool: dbConfig.pool,
  },
);

// Import models
const User = require("./User")(sequelize);
const Post = require("./Post")(sequelize);
const Page = require("./Page")(sequelize);
const DynamicForm = require('./DynamicForm')(sequelize);
const Category = require("./Category")(sequelize);
const Tag = require("./Tag")(sequelize);
const Comment = require("./Comment")(sequelize);
const Setting = require("./Setting")(sequelize);
// sourav
const HomepageSection = require("./HomepageSection")(
  sequelize,
  Sequelize.DataTypes,
);
const HomepageSectionField = require("./HomepageSectionField")(
  sequelize,
  Sequelize.DataTypes,
);
const MainServicePageSection = require("./ServicesPageSection")(
  sequelize,
  Sequelize.DataTypes,
);
const MainServicePageSectionField = require("./ServicesPageSectionField")(
  sequelize,
  Sequelize.DataTypes,
);
// AboutUS Admin UI
const AboutPageSection = require("./AboutPageSection")(
  sequelize,
  Sequelize.DataTypes,
);
const AboutPageSectionField = require("./AboutPageSectionField")(
  sequelize,
  Sequelize.DataTypes,
);

// Web Development Admin UI
const WebDevelopmentPageSection = require("./WebDevelopmentPageSection")(
  sequelize,
  Sequelize.DataTypes,
);
const WebDevelopmentPageSectionField =
  require("./WebDevelopmentPageSectionField")(sequelize, Sequelize.DataTypes);

// Contact-US Admin UI
const ContactPageSection = require("./ContactPageSection")(
  sequelize,
  Sequelize.DataTypes,
);
const ContactPageSectionField = require("./ContactPageSectionField")(
  sequelize,
  Sequelize.DataTypes,
);

// Giving Back Admin UI
const GivingBackPageSection = require("./GivingBackPageSection")(
  sequelize,
  Sequelize.DataTypes,
);
const GivingBackPageSectionField = require("./GivingBackPageSectionField")(
  sequelize,
  Sequelize.DataTypes,
);

// NEW GENERIC SERVICE BUILDER
const SubServicePageSection = require("./ServicePageSection")(
  sequelize,
  Sequelize.DataTypes,
);

const SubServicePageSectionField = require("./ServicePageSectionField")(
  sequelize,
  Sequelize.DataTypes,
);

const SocialLink = require("./SocialLink")(sequelize, Sequelize);

// Define associations

// User associations
User.hasMany(Post, {
  foreignKey: "author_id",
  as: "posts",
});

User.hasMany(Comment, {
  foreignKey: "user_id",
  as: "comments",
});

// Post associations
Post.belongsTo(User, {
  foreignKey: "author_id",
  as: "author",
});

Post.belongsToMany(Category, {
  through: "post_categories",
  foreignKey: "post_id",
  otherKey: "category_id",
  as: "categories",
  timestamps: false,
});

Post.belongsToMany(Tag, {
  through: "post_tags",
  foreignKey: "post_id",
  otherKey: "tag_id",
  as: "tags",
  timestamps: false,
});

Post.hasMany(Comment, {
  foreignKey: "post_id",
  as: "comments",
});

// Category associations
Category.belongsToMany(Post, {
  through: "post_categories",
  foreignKey: "category_id",
  otherKey: "post_id",
  as: "posts",
  timestamps: false,
});

// Tag associations
Tag.belongsToMany(Post, {
  through: "post_tags",
  foreignKey: "tag_id",
  otherKey: "post_id",
  as: "posts",
  timestamps: false,
});

// Comment associations
Comment.belongsTo(Post, {
  foreignKey: "post_id",
  as: "post",
});

Comment.belongsTo(User, {
  foreignKey: "user_id",
  as: "author",
});

// Page self associations
Page.belongsTo(Page, {
  foreignKey: "parentId",
  as: "parent",
});

Page.hasMany(Page, {
  foreignKey: "parentId",
  as: "children",
});

// Generic Service Page Builder
SubServicePageSection.hasMany(SubServicePageSectionField, {
  foreignKey: "section_id",
  as: "fields",
  onDelete: "CASCADE",
});

SubServicePageSectionField.belongsTo(SubServicePageSection, {
  foreignKey: "section_id",
});

// HomePage  Admin UI
HomepageSection.hasMany(HomepageSectionField, {
  foreignKey: "section_id",
  as: "fields",
  onDelete: "CASCADE",
});

HomepageSectionField.belongsTo(HomepageSection, {
  foreignKey: "section_id",
});

// Service Admin UI
MainServicePageSection.hasMany(MainServicePageSectionField, {
  foreignKey: "section_id",
  as: "fields",
  onDelete: "CASCADE",
});

MainServicePageSectionField.belongsTo(MainServicePageSection, {
  foreignKey: "section_id",
});

// About Page Admin UI
AboutPageSection.hasMany(AboutPageSectionField, {
  foreignKey: "section_id",
  as: "fields",
  onDelete: "CASCADE",
});

AboutPageSectionField.belongsTo(AboutPageSection, {
  foreignKey: "section_id",
});

// Giving Back Page Admin UI
GivingBackPageSection.hasMany(GivingBackPageSectionField, {
  foreignKey: "section_id",
  as: "fields",
  onDelete: "CASCADE",
});

GivingBackPageSectionField.belongsTo(GivingBackPageSection, {
  foreignKey: "section_id",
});

// Web Development Admin UI associations
WebDevelopmentPageSection.hasMany(WebDevelopmentPageSectionField, {
  foreignKey: "section_id",
  as: "fields",
  onDelete: "CASCADE",
});

WebDevelopmentPageSectionField.belongsTo(WebDevelopmentPageSection, {
  foreignKey: "section_id",
});

// Contact Page Admin UI
ContactPageSection.hasMany(ContactPageSectionField, {
  foreignKey: "section_id",
  as: "fields",
  onDelete: "CASCADE",
});

ContactPageSectionField.belongsTo(ContactPageSection, {
  foreignKey: "section_id",
});

// Export models and sequelize instance
module.exports = {
  sequelize,
  Sequelize,
  User,
  Post,
  Page,
  DynamicForm,
  Category,
  Tag,
  Comment,
  Setting,
  HomepageSection,
  HomepageSectionField,
  MainServicePageSection,
  MainServicePageSectionField,
  AboutPageSection,
  AboutPageSectionField,
  WebDevelopmentPageSection,
  WebDevelopmentPageSectionField,
  ContactPageSection,
  ContactPageSectionField,
  SubServicePageSection,
  SubServicePageSectionField,
  SocialLink,
    GivingBackPageSection,
  GivingBackPageSectionField,
};
