import request from '@/config/axios'

// IoT 数据流转目的 VO
export interface DataSinkVO {
  id?: number // 桥梁编号
  name?: string // 桥梁名称
  description?: string // 桥梁描述
  status?: number // 桥梁状态
  direction?: number // 桥梁方向
  type?: number // 桥梁类型
  config?:
    | HttpConfig
    | TcpConfig
    | WebSocketConfig
    | MqttConfig
    | DatabaseConfig
    | RocketMQConfig
    | KafkaMQConfig
    | RabbitMQConfig
    | RedisStreamMQConfig // 桥梁配置
}

interface Config {
  type: string
}

/** HTTP 配置 */
export interface HttpConfig extends Config {
  url: string
  method: string
  headers: Record<string, string>
  query: Record<string, string>
  body: string
}

/** TCP 配置 */
export interface TcpConfig extends Config {
  host: string
  port: number
  connectTimeoutMs: number
  readTimeoutMs: number
  ssl: boolean
  sslCertPath: string
  dataFormat: string
  heartbeatIntervalMs: number
  reconnectIntervalMs: number
  maxReconnectAttempts: number
}

/** WebSocket 配置 */
export interface WebSocketConfig extends Config {
  serverUrl: string
  connectTimeoutMs: number
  sendTimeoutMs: number
  heartbeatIntervalMs: number
  heartbeatMessage: string
  subprotocols: string
  customHeaders: string
  verifySslCert: boolean
  dataFormat: string
  reconnectIntervalMs: number
  maxReconnectAttempts: number
  enableCompression: boolean
  sendRetryCount: number
  sendRetryIntervalMs: number
}

/** MQTT 配置 */
export interface MqttConfig extends Config {
  url: string
  username: string
  password: string
  clientId: string
  topic: string
}

/** RocketMQ 配置 */
export interface RocketMQConfig extends Config {
  nameServer: string
  accessKey: string
  secretKey: string
  group: string
  topic: string
  tags: string
}

/** Kafka 配置 */
export interface KafkaMQConfig extends Config {
  bootstrapServers: string
  username: string
  password: string
  ssl: boolean
  topic: string
}

/** RabbitMQ 配置 */
export interface RabbitMQConfig extends Config {
  host: string
  port: number
  virtualHost: string
  username: string
  password: string
  exchange: string
  routingKey: string
  queue: string
}

/** Redis Stream MQ 配置 */
export interface RedisStreamMQConfig extends Config {
  host: string
  port: number
  password: string
  database: number
  topic: string
}

/** Database 配置 */
export interface DatabaseConfig extends Config {
  url: string // 数据库连接 URL
  username: string // 数据库用户名
  password: string // 数据库密码
  driverClassName: string // 数据库驱动
  tableName: string // 目标表名
  fieldMapping: Record<string, string> // 字段映射
  saveMetadata: boolean // 是否保存元数据
}

/** 数据流转目的类型 */
export const IotDataSinkTypeEnum = {
  HTTP: 1,
  TCP: 2,
  WEBSOCKET: 3,
  MQTT: 10,
  DATABASE: 20,
  REDIS_STREAM: 21,
  ROCKETMQ: 30,
  RABBITMQ: 31,
  KAFKA: 32
} as const

// 数据流转目的 API
export const DataSinkApi = {
  // 查询数据流转目的分页
  getDataSinkPage: async (params: any) => {
    return await request.get({ url: `/iot/data-sink/page`, params })
  },

  // 查询数据流转目的详情
  getDataSink: async (id: number) => {
    return await request.get({ url: `/iot/data-sink/get?id=` + id })
  },

  // 新增数据流转目的
  createDataSink: async (data: DataSinkVO) => {
    return await request.post({ url: `/iot/data-sink/create`, data })
  },

  // 修改数据流转目的
  updateDataSink: async (data: DataSinkVO) => {
    return await request.put({ url: `/iot/data-sink/update`, data })
  },

  // 删除数据流转目的
  deleteDataSink: async (id: number) => {
    return await request.delete({ url: `/iot/data-sink/delete?id=` + id })
  },

  // 查询数据流转目的（精简）列表
  getDataSinkSimpleList() {
    return request.get({ url: '/iot/data-sink/simple-list' })
  },

  // 自动创建数据库表
  autoCreateTable: async (data: {
    url: string
    username: string
    password: string
    driverClassName: string
    tableName: string
    fieldMapping: Record<string, string>
    saveMetadata: boolean
  }) => {
    return await request.post({ url: `/iot/data-sink/database/auto-create-table`, data })
  },

  // 同步数据库表结构
  syncTableStructure: async (data: {
    url: string
    username: string
    password: string
    driverClassName: string
    tableName: string
    fieldMapping: Record<string, string>
    saveMetadata: boolean
  }) => {
    return await request.post({ url: `/iot/data-sink/database/sync-table-structure`, data })
  }
}
