/**
 * 数据字典工具类
 */
import { useDictStoreWithOut } from '@/store/modules/dict'
import { ElementPlusInfoType } from '@/types/elementPlus'

const dictStore = useDictStoreWithOut()

/**
 * 获取 dictType 对应的数据字典数组
 *
 * @param dictType 数据类型
 * @returns {*|Array} 数据字典数组
 */
export interface DictDataType {
  dictType: string
  label: string
  value: string | number | boolean
  colorType: ElementPlusInfoType | ''
  cssClass: string
}

export interface NumberDictDataType extends DictDataType {
  value: number
}

export interface StringDictDataType extends DictDataType {
  value: string
}

export const getDictOptions = (dictType: string) => {
  return dictStore.getDictByType(dictType) || []
}

export const getIntDictOptions = (dictType: string): NumberDictDataType[] => {
  // 获得通用的 DictDataType 列表
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  // 转换成 number 类型的 NumberDictDataType 类型
  // why 需要特殊转换：避免 IDEA 在 v-for="dict in getIntDictOptions(...)" 时，el-option 的 key 会告警
  const dictOption: NumberDictDataType[] = []
  dictOptions.forEach((dict: DictDataType) => {
    dictOption.push({
      ...dict,
      value: parseInt(dict.value + '')
    })
  })
  return dictOption
}

export const getStrDictOptions = (dictType: string) => {
  // 获得通用的 DictDataType 列表
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  // 转换成 string 类型的 StringDictDataType 类型
  // why 需要特殊转换：避免 IDEA 在 v-for="dict in getStrDictOptions(...)" 时，el-option 的 key 会告警
  const dictOption: StringDictDataType[] = []
  dictOptions.forEach((dict: DictDataType) => {
    dictOption.push({
      ...dict,
      value: dict.value + ''
    })
  })
  return dictOption
}

export const getBoolDictOptions = (dictType: string) => {
  const dictOption: DictDataType[] = []
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  dictOptions.forEach((dict: DictDataType) => {
    dictOption.push({
      ...dict,
      value: dict.value + '' === 'true'
    })
  })
  return dictOption
}

/**
 * 获取指定字典类型的指定值对应的字典对象
 * @param dictType 字典类型
 * @param value 字典值
 * @return DictDataType 字典对象
 */
export const getDictObj = (dictType: string, value: any): DictDataType | undefined => {
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  for (const dict of dictOptions) {
    if (dict.value === value + '') {
      return dict
    }
  }
}

/**
 * 获得字典数据的文本展示
 *
 * @param dictType 字典类型
 * @param value 字典数据的值
 * @return 字典名称
 */
export const getDictLabel = (dictType: string, value: any): string => {
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  const dictLabel = ref('')
  dictOptions.forEach((dict: DictDataType) => {
    if (dict.value === value + '') {
      dictLabel.value = dict.label
    }
  })
  return dictLabel.value
}

export enum DICT_TYPE {
  USER_TYPE = 'user_type',
  COMMON_STATUS = 'common_status',
  TERMINAL = 'terminal', // 终端
  DATE_INTERVAL = 'date_interval', // 数据间隔

  // ========== SYSTEM 模块 ==========
  SYSTEM_USER_SEX = 'system_user_sex',
  SYSTEM_MENU_TYPE = 'system_menu_type',
  SYSTEM_ROLE_TYPE = 'system_role_type',
  SYSTEM_DATA_SCOPE = 'system_data_scope',
  SYSTEM_NOTICE_TYPE = 'system_notice_type',
  SYSTEM_LOGIN_TYPE = 'system_login_type',
  SYSTEM_LOGIN_RESULT = 'system_login_result',
  SYSTEM_SMS_CHANNEL_CODE = 'system_sms_channel_code',
  SYSTEM_SMS_TEMPLATE_TYPE = 'system_sms_template_type',
  SYSTEM_SMS_SEND_STATUS = 'system_sms_send_status',
  SYSTEM_SMS_RECEIVE_STATUS = 'system_sms_receive_status',
  SYSTEM_OAUTH2_GRANT_TYPE = 'system_oauth2_grant_type',
  SYSTEM_MAIL_SEND_STATUS = 'system_mail_send_status',
  SYSTEM_NOTIFY_TEMPLATE_TYPE = 'system_notify_template_type',
  SYSTEM_SOCIAL_TYPE = 'system_social_type',

  // ========== INFRA 模块 ==========
  INFRA_BOOLEAN_STRING = 'infra_boolean_string',
  INFRA_JOB_STATUS = 'infra_job_status',
  INFRA_JOB_LOG_STATUS = 'infra_job_log_status',
  INFRA_API_ERROR_LOG_PROCESS_STATUS = 'infra_api_error_log_process_status',
  INFRA_CONFIG_TYPE = 'infra_config_type',
  INFRA_CODEGEN_TEMPLATE_TYPE = 'infra_codegen_template_type',
  INFRA_CODEGEN_FRONT_TYPE = 'infra_codegen_front_type',
  INFRA_CODEGEN_SCENE = 'infra_codegen_scene',
  INFRA_FILE_STORAGE = 'infra_file_storage',
  INFRA_OPERATE_TYPE = 'infra_operate_type',

  // ========== BPM 模块 ==========
  BPM_MODEL_TYPE = 'bpm_model_type',
  BPM_MODEL_FORM_TYPE = 'bpm_model_form_type',
  BPM_TASK_CANDIDATE_STRATEGY = 'bpm_task_candidate_strategy',
  BPM_PROCESS_INSTANCE_STATUS = 'bpm_process_instance_status',
  BPM_TASK_STATUS = 'bpm_task_status',
  BPM_OA_LEAVE_TYPE = 'bpm_oa_leave_type',
  BPM_PROCESS_LISTENER_TYPE = 'bpm_process_listener_type',
  BPM_PROCESS_LISTENER_VALUE_TYPE = 'bpm_process_listener_value_type',

  // ========== PAY 模块 ==========
  PAY_CHANNEL_CODE = 'pay_channel_code', // 支付渠道编码类型
  PAY_ORDER_STATUS = 'pay_order_status', // 商户支付订单状态
  PAY_REFUND_STATUS = 'pay_refund_status', // 退款订单状态
  PAY_NOTIFY_STATUS = 'pay_notify_status', // 商户支付回调状态
  PAY_NOTIFY_TYPE = 'pay_notify_type', // 商户支付回调状态
  PAY_TRANSFER_STATUS = 'pay_transfer_status', // 转账订单状态
  PAY_TRANSFER_TYPE = 'pay_transfer_type', // 转账订单状态

  // ========== MP 模块 ==========
  MP_AUTO_REPLY_REQUEST_MATCH = 'mp_auto_reply_request_match', // 自动回复请求匹配类型
  MP_MESSAGE_TYPE = 'mp_message_type', // 消息类型

  // ========== Member 会员模块 ==========
  MEMBER_POINT_BIZ_TYPE = 'member_point_biz_type', // 积分的业务类型
  MEMBER_EXPERIENCE_BIZ_TYPE = 'member_experience_biz_type', // 会员经验业务类型

  // ========== MALL - 商品模块 ==========
  PRODUCT_SPU_STATUS = 'product_spu_status', //商品状态

  // ========== MALL - 交易模块 ==========
  EXPRESS_CHARGE_MODE = 'trade_delivery_express_charge_mode', //快递的计费方式
  TRADE_AFTER_SALE_STATUS = 'trade_after_sale_status', // 售后 - 状态
  TRADE_AFTER_SALE_WAY = 'trade_after_sale_way', // 售后 - 方式
  TRADE_AFTER_SALE_TYPE = 'trade_after_sale_type', // 售后 - 类型
  TRADE_ORDER_TYPE = 'trade_order_type', // 订单 - 类型
  TRADE_ORDER_STATUS = 'trade_order_status', // 订单 - 状态
  TRADE_ORDER_ITEM_AFTER_SALE_STATUS = 'trade_order_item_after_sale_status', // 订单项 - 售后状态
  TRADE_DELIVERY_TYPE = 'trade_delivery_type', // 配送方式
  BROKERAGE_ENABLED_CONDITION = 'brokerage_enabled_condition', // 分佣模式
  BROKERAGE_BIND_MODE = 'brokerage_bind_mode', // 分销关系绑定模式
  BROKERAGE_BANK_NAME = 'brokerage_bank_name', // 佣金提现银行
  BROKERAGE_WITHDRAW_TYPE = 'brokerage_withdraw_type', // 佣金提现类型
  BROKERAGE_RECORD_BIZ_TYPE = 'brokerage_record_biz_type', // 佣金业务类型
  BROKERAGE_RECORD_STATUS = 'brokerage_record_status', // 佣金状态
  BROKERAGE_WITHDRAW_STATUS = 'brokerage_withdraw_status', // 佣金提现状态

  // ========== MALL - 营销模块 ==========
  PROMOTION_DISCOUNT_TYPE = 'promotion_discount_type', // 优惠类型
  PROMOTION_PRODUCT_SCOPE = 'promotion_product_scope', // 营销的商品范围
  PROMOTION_COUPON_TEMPLATE_VALIDITY_TYPE = 'promotion_coupon_template_validity_type', // 优惠劵模板的有限期类型
  PROMOTION_COUPON_STATUS = 'promotion_coupon_status', // 优惠劵的状态
  PROMOTION_COUPON_TAKE_TYPE = 'promotion_coupon_take_type', // 优惠劵的领取方式
  PROMOTION_CONDITION_TYPE = 'promotion_condition_type', // 营销的条件类型枚举
  PROMOTION_BARGAIN_RECORD_STATUS = 'promotion_bargain_record_status', // 砍价记录的状态
  PROMOTION_COMBINATION_RECORD_STATUS = 'promotion_combination_record_status', // 拼团记录的状态
  PROMOTION_BANNER_POSITION = 'promotion_banner_position', // banner 定位

  // ========== CRM - 客户管理模块 ==========
  CRM_AUDIT_STATUS = 'crm_audit_status', // CRM 审批状态
  CRM_CONFIRM_STATUS = 'crm_confirm_status', // CRM 客户确认状态
  CRM_BIZ_TYPE = 'crm_biz_type', // CRM 业务类型
  CRM_BUSINESS_END_STATUS_TYPE = 'crm_business_end_status_type', // CRM 商机结束状态类型
  CRM_RECEIVABLE_RETURN_TYPE = 'crm_receivable_return_type', // CRM 回款的还款方式
  CRM_CUSTOMER_INDUSTRY = 'crm_customer_industry', // CRM 客户所属行业
  CRM_CUSTOMER_LEVEL = 'crm_customer_level', // CRM 客户级别
  CRM_CUSTOMER_SOURCE = 'crm_customer_source', // CRM 客户来源
  CRM_PRODUCT_STATUS = 'crm_product_status', // CRM 商品状态
  CRM_PERMISSION_LEVEL = 'crm_permission_level', // CRM 数据权限的级别
  CRM_PRODUCT_UNIT = 'crm_product_unit', // CRM 产品单位
  CRM_FOLLOW_UP_TYPE = 'crm_follow_up_type', // CRM 跟进方式
  CRM_PRODUCT_INVOICE='crm_product_invoice',// 产品票据
  CRM_PRODUCT_INVOICE_ITEMS='crm_product_invoice_items',// 产品开票项目
  CRM_SERVICE_FEE_INVOICE='crm_service_fee_invoice',// 服务费票据
  CRM_SERVICE_FEE_INVOICE_ITEMS='crm_service_fee_invoice_items',// 服务费开票项目
  SALE_STAGE='sale_stage',// 销售阶段
  TIME_TYPE='time_type',// 时间类型
  CRM_PARTNER_TYPE = 'crm_partner_type',//合作类型
  CRM_PARTNER_TYPE1 = 'CRM_PARTNER_TYPE1',//合作类型
  CRM_SERVICE_FEE_COLLECTION_METHOD = 'crm_service_fee_collection_method',//服务费收取方式
  CRM_CONTACT_ROLE_TYPE = 'crm_contact_role_type',//角色
  CRM_CONTRACT_PENALTY_RATE = 'crm_contract_penalty_rate',//违约金
  CRM_CONTRACT_LATE_PAYMENT_RATE = 'crm_contract_late_payment_rate',//延期付款率
  CRM_PRODUCT_CATEGORY = "crm_product_category", //CRM 产品类型
  CRM_PRODUCT_DETAIL_TYPE = "crm_product_detail_type", //CRM 产品明细类型
  CRM_COOPERATION_TYPE = "crm_cooperation_type", //CRM 合作类型
  CRM_COOPERATION_AREA = "crm_cooperation_area", //CRM 合作地区
  CRM_CUSTOMER_STSTUS = "crm_customer_status", //CRM 客户状态
  CRM_RETURN_VISIT_STSTUS = "crm_return_visit_type", //CRM 回访类型
  CRM_COMPLAINT_METHOD = "crm_complaint_method", // 投诉方式
  CRM_COMPLAINT_LEVEL = "crm_complaint_level", // 投诉级别
  TECH_SUPPORT = "tech_support", // 是否
  CREDIT_METHOD="credit_method",  //授信方式
  CRM_APPLICABLE_PROJECTS="crm_applicable_projects", //适用项目
  // 商机账期
  PAYMENT_TERM = "payment_term", // 投诉级别
  CREDIT_CALC_CYCLE = "credit_calc_cycle",//授信计算周期
  DOCKING_MODE="docking_mode",
  CRM_PROGRESS="crm_progess",  //进度
  SYNCHRONIZATION_STATUS="synchronization_status",  //同步状态
  MATCHING_PRODUCT_TYPES="matching_product_types",  //对接产品类型
  CRM_SERVICE_FEE_COLLECTION_METHOD_TYPE = 'crm_service_fee_collection_method_type', // 服务费收取方式类型
  CRM_URGENCY_LEVEL = "crm_urgency_level", // 紧急程度
  CRM_FEEDBACK_LEVEL = "crm_feedback_level", // 反馈级别
  CRM_FEEDBACK_TYPE = "crm_feedback_type", // 反馈类型
  CRM_QUOTA_CONFIG_TYPE = "crm_quota_config_type",//额度类型
  CRM_QUOTA_CONFIG_ITEM_TYPE = "crm_quota_config_item_type",//配置项
  CRM_EXPECT_RESULT_TYPE = "crm_expect_result_type",//期望结果
  

  // ========== ERP - 企业资源计划模块  ==========

  // ========== TTS - 项目模块  ==========
  TTS_PROJECT_LEVEL="tts_project_level", //项目级别
  TTS_PROJECT_TYPE="tts_project_type", //项目类型
  TTS_TASK_LEVEL = 'tts_task_level',   //对接模式
  TTS_APPLY_STATUS = 'tts_apply_status',


  // ========== ERP - 企业资源计划模块  ==========
  ERP_AUDIT_STATUS = 'erp_audit_status', // ERP 审批状态
  ERP_STOCK_RECORD_BIZ_TYPE = 'erp_stock_record_biz_type', // 库存明细的业务类型

  // ========== AI - 人工智能模块  ==========
  AI_PLATFORM = 'ai_platform', // AI 平台
  AI_MODEL_TYPE = 'ai_model_type', // AI 模型类型
  AI_IMAGE_STATUS = 'ai_image_status', // AI 图片状态
  AI_MUSIC_STATUS = 'ai_music_status', // AI 音乐状态
  AI_GENERATE_MODE = 'ai_generate_mode', // AI 生成模式
  AI_WRITE_TYPE = 'ai_write_type', // AI 写作类型
  AI_WRITE_LENGTH = 'ai_write_length', // AI 写作长度
  AI_WRITE_FORMAT = 'ai_write_format', // AI 写作格式
  AI_WRITE_TONE = 'ai_write_tone', // AI 写作语气
  AI_WRITE_LANGUAGE = 'ai_write_language', // AI 写作语言

  // ========== IOT - 物联网模块  ==========
  IOT_NET_TYPE = 'iot_net_type', // IOT 联网方式
  IOT_VALIDATE_TYPE = 'iot_validate_type', // IOT 数据校验级别
  IOT_PRODUCT_STATUS = 'iot_product_status', // IOT 产品状态
  IOT_PRODUCT_DEVICE_TYPE = 'iot_product_device_type', // IOT 产品设备类型
  IOT_DATA_FORMAT = 'iot_data_format', // IOT 数据格式
  IOT_PROTOCOL_TYPE = 'iot_protocol_type', // IOT 接入网关协议
  IOT_DEVICE_STATE = 'iot_device_state', // IOT 设备状态
  IOT_THING_MODEL_TYPE = 'iot_thing_model_type', // IOT 产品功能类型
  IOT_DATA_TYPE = 'iot_data_type', // IOT 数据类型
  IOT_THING_MODEL_UNIT = 'iot_thing_model_unit', // IOT 物模型单位
  IOT_RW_TYPE = 'iot_rw_type', // IOT 读写类型
  IOT_PLUGIN_DEPLOY_TYPE = 'iot_plugin_deploy_type', // IOT 插件部署类型
  IOT_PLUGIN_STATUS = 'iot_plugin_status', // IOT 插件状态
  IOT_PLUGIN_TYPE = 'iot_plugin_type', // IOT 插件类型
  IOT_DATA_BRIDGE_DIRECTION_ENUM = 'iot_data_bridge_direction_enum', // 桥梁方向
  IOT_DATA_BRIDGE_TYPE_ENUM = 'iot_data_bridge_type_enum', // 桥梁类型


  // ========== HRM - 模块  ==========
  // 会议提醒
  HRM_MEETING_NOTICE = 'hrm_meeting_notice',
  // 会议室预约状态
  HRM_MEETING_BOOK_STATUS = 'hrm_meeting_book_status',
  // 会议室地址
  HRM_MEETING_ADDRESS = 'hrm_meeting_address',
  // 会议状态
  HRM_MEETING_STATUS = 'hrm_meeting_status',
  // 会议人员签到状态
  HRM_MEETING_SIGN_STATUS = 'hrm_meeting_sign_status',
  // 会议人员确认情况
  HRM_MEETING_CONFIRM_STATUS = 'hrm_meeting_confirm_status',
  // 招聘需求类型
  HRM_REQUEST_TYPE = 'hrm_request_type',
  // 招聘年龄范围
  HRM_AGE_RANGE = 'hrm_age_range',
  // 招聘薪资待遇
  HRM_MONTHLY_SALARY = 'hrm_monthly_salary',
  // 学历
  HRM_EDUCATION = 'hrm_education',
  // 工作地点
  HRM_WORK_LOCATION = 'hrm_work_location',
  // 婚姻状况
  HRM_MARITAL_STATUS = 'hrm_marital_status',
  // 性别
  HRM_GENDER = 'hrm_gender',
  // 是否内推
  HRM_INTERNAL_REF = 'hrm_internal_ref',
  // 岗位类型
  HRM_POST_TYPE = 'hrm_post_type',
  // 岗位职级
  HRM_POST_RANK = 'hrm_post_rank',
  // 岗位档级
  HRM_GRADE_LEVEL = 'hrm_grade_level',
  // 课件类型
  HRM_COURSE_TYPE = 'hrm_course_type',
  // 课件题目类型
  HRM_QUESTION_TYPE = 'hrm_question_type',
  // 物品分类
  HRM_ITEM_CATEGORY = 'hrm_item_category',
  // 物品规格
  HRM_ITEM_TYPE = 'hrm_item_type',
  // 印章类型
  HRM_SEAL_TYPE = 'hrm_seal_type',
  // 公告类别
  HRM_PUBLISH_TYPE = 'hrm_publish_type',
  // 发布模式
  HRM_PUBLISH_MODE = 'hrm_publish_mode',
  // 发布范围类型
  HRM_PUBLISH_RANGER_TYPE = 'hrm_publish_ranger_type',
  // 发布状态
  HRM_PUBLISH_STATUS = 'hrm_publish_status',
  // 公告通知类型
  HRM_ANNO_TYPE = 'hrm_anno_type',
  // 聘用形式
  HRM_EMPLOY_TYPE = 'hrm_employ_type',
  // 民族
  HRM_NATION = 'hrm_nation',
  // 户籍类型
  HRM_HOUSEHOLD_TYPE = 'hrm_household_type',
  // 政治面貌
  HRM_POLITICAL_STATUS = 'hrm_political_status',
  // 家庭关系
  HRM_RELATIONSHIP = 'hrm_relationship',
  // 五险缴纳情况
  HRM_INSURANCE_STATUS = 'hrm_insurance_status',
  // 学制类型
  HRM_EDUCATION_SYSTEM_TYPE = 'hrm_education_system_type',
  // 师徒类型
  HRM_MENTORS_TYPE = 'hrm_mentors_type',
  // 离职原因
  HRM_RESIGNATION_REASON = 'hrm_resignation_reason',
  // 人事证明类型
  HRM_CERTIFICATE_TYPE = 'hrm_certificate_type',
  // 调岗类型
  HRM_APPLY_TYPE = 'hrm_apply_type',
  // 调岗原因
  HRM_APPLY_REASON = 'hrm_apply_reason',
  // 关怀类型
  HRM_CARA_TYPE = 'hrm_cara_type',
  // 通知范围
  HRM_NOTICE_SCOPE = 'hrm_notice_scope',
  // 发送时间方式
  HRM_RELEASE_METHOD = 'hrm_release_method',
  // 通知方式
  HRM_NOTICE_METHOD = 'hrm_notice_method',
  // 入职关怀日期类型
  HRM_EMPLOYMENT_TYPE = 'hrm_employment_type',
  // 自定义通知类型
  HRM_DIY_TYPE = 'hrm_diy_type',
  // 补助类型
  HRM_SUBSIDY_TYPE = 'hrm_subsidy_type',
  // 入职关怀发送通知
  HRM_EMPLOYMENT_NOTICE_TYPE = 'hrm_employment_notice_type',
  // 自定义事件名称
  HRM_DIY_EVENT_TYPE = 'hrm_diy_event_type',
  // 员工消息类型
  HRM_MESSAGE_TYPE = 'hrm_message_type',
  // 消息状态
  HRM_MESSAGE_STATUS = 'hrm_message_status',
  // 绩效等级
  HRM_PERFORMANCE_LEVEL = 'hrm_performance_level',
  // 考核类型
  HRM_ASSESS_TYPE = 'hrm_assess_type',
  //需求部门
  HRM_EMAND_DEPARTMENT = 'hrm_emand_department',

 HRM_CLOCK_STATUS = 'hrm-clock-status',
}
