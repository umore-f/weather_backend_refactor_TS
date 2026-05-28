import { Model, Sequelize, DataTypes, type Optional, type ModelStatic } from 'sequelize';

// 模型完整属性（所有字段必填，反映数据库实际存储结构）
interface CityAttributes {
  id: string;
  name: string;
  province: string | null;
  lat: number;
  lon: number;
  timezone: string;
  is_active: boolean;
  city_id: string | null;
  createdAt?: Date;   // timestamps 开启，但一般由数据库自动生成
  updatedAt?: Date;
}

// 创建时可选的字段（有默认值或可自动生成）
type CityCreationAttributes = Optional<CityAttributes, 'timezone' | 'is_active'>;

class City extends Model<CityAttributes, CityCreationAttributes> implements CityAttributes {
  public id!: string;
  public name!: string;
  public province!: string | null;
  public lat!: number;
  public lon!: number;
  public timezone!: string;
  public is_active!: boolean;
  public city_id!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: Record<string, ModelStatic<Model>>) {
    // 定义关联关系
  }
}

export default (sequelize: Sequelize, dataTypes: typeof DataTypes) => {
  City.init(
    {
      id: {
        type: dataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
        comment: 'id',
      },
      name: {
        type: dataTypes.STRING(50),
        allowNull: false,
        comment: '城市名称',
      },
      province: {
        type: dataTypes.STRING(50),
        allowNull: true,
        comment: '所属省份',
      },
      lat: {
        type: dataTypes.DECIMAL(10, 6),
        allowNull: false,
        comment: '纬度',
      },
      lon: {
        type: dataTypes.DECIMAL(10, 6),
        allowNull: false,
        comment: '经度',
      },
      timezone: {
        type: dataTypes.STRING(32),
        defaultValue: 'Asia/Shanghai',
        comment: '时区',
      },
      is_active: {
        type: dataTypes.BOOLEAN,
        defaultValue: true,
        comment: '是否启用（用于定时任务）',
      },
      city_id: {
        type: dataTypes.STRING(50),
        allowNull: true,
        comment: '和风天气城市id',
      },
    },
    {
      sequelize,
      modelName: 'City',
      tableName: 'cities',
      timestamps: true,
      underscored: true,
      comment: '城市基础信息表',
      indexes: [
        { name: 'idx_province', fields: ['province'] },
        { name: 'idx_location', fields: ['lat', 'lon'] },
      ],
    }
  );
  return City;
};