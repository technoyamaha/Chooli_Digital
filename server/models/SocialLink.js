module.exports = (sequelize, DataTypes) => {
  const SocialLink = sequelize.define(
    "SocialLink",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: DataTypes.STRING,
      icon: DataTypes.STRING,
      url: DataTypes.STRING,
    },
    {
      tableName: "social_links",   
      timestamps: true,
      underscored: true,
    }
  );

  return SocialLink;
};
