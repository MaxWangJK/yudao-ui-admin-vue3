<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
    >
      <el-form-item label="用户登录账号IDsys_user表" prop="acctId">
        <el-input
          v-model="queryParams.acctId"
          placeholder="请输入用户登录账号IDsys_user表"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="员工编号" prop="userNo">
        <el-input
          v-model="queryParams.userNo"
          placeholder="请输入员工编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="员工姓名" prop="realName">
        <el-input
          v-model="queryParams.realName"
          placeholder="请输入员工姓名"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input
          v-model="queryParams.phone"
          placeholder="请输入手机号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input
          v-model="queryParams.email"
          placeholder="请输入邮箱"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="入职日期" prop="employmentDate">
        <el-date-picker
          v-model="queryParams.employmentDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="转正日期" prop="regularizationDate">
        <el-date-picker
          v-model="queryParams.regularizationDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="岗位Id" prop="postId">
        <el-input
          v-model="queryParams.postId"
          placeholder="请输入岗位Id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="职级" prop="postLevel">
        <el-select
          v-model="queryParams.postLevel"
          placeholder="请选择职级"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_POST_RANK)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="档级" prop="gradeLevel">
        <el-select
          v-model="queryParams.gradeLevel"
          placeholder="请选择档级"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_GRADE_LEVEL)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="聘用形式（全职、见习、实习、劳务、联创、其他）" prop="employType">
        <el-select
          v-model="queryParams.employType"
          placeholder="请选择聘用形式（全职、见习、实习、劳务、联创、其他）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EMPLOY_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="试用开始日期" prop="trialStartDate">
        <el-date-picker
          v-model="queryParams.trialStartDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="试用结束日期" prop="trialEndDate">
        <el-date-picker
          v-model="queryParams.trialEndDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="试用期限（月）" prop="probationPeriod">
        <el-input
          v-model="queryParams.probationPeriod"
          placeholder="请输入试用期限（月）"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="合同开始日期" prop="contractStartDate">
        <el-date-picker
          v-model="queryParams.contractStartDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="合同结束日期" prop="contractEndDate">
        <el-date-picker
          v-model="queryParams.contractEndDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="合同期限（年）" prop="contractTerm">
        <el-input
          v-model="queryParams.contractTerm"
          placeholder="请输入合同期限（年）"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="性别（男、女、其他）" prop="gender">
        <el-select
          v-model="queryParams.gender"
          placeholder="请选择性别（男、女、其他）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.SYSTEM_USER_SEX)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="年龄" prop="age">
        <el-input
          v-model="queryParams.age"
          placeholder="请输入年龄"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="简历附件" prop="resume">
        <el-input
          v-model="queryParams.resume"
          placeholder="请输入简历附件"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="形象照" prop="workPhoto">
        <el-input
          v-model="queryParams.workPhoto"
          placeholder="请输入形象照"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="身份证人像" prop="idCardFaceSide">
        <el-input
          v-model="queryParams.idCardFaceSide"
          placeholder="请输入身份证人像"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="身份证国徽" prop="idCardNationalEmblemSide">
        <el-input
          v-model="queryParams.idCardNationalEmblemSide"
          placeholder="请输入身份证国徽"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="现住址" prop="currentAddress">
        <el-input
          v-model="queryParams.currentAddress"
          placeholder="请输入现住址"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="身份证号" prop="idCardNumber">
        <el-input
          v-model="queryParams.idCardNumber"
          placeholder="请输入身份证号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="出生日期" prop="birthDate">
        <el-date-picker
          v-model="queryParams.birthDate"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="发证机关" prop="issuingAuthority">
        <el-input
          v-model="queryParams.issuingAuthority"
          placeholder="请输入发证机关"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="民族（56个民族）" prop="nation">
        <el-select
          v-model="queryParams.nation"
          placeholder="请选择民族（56个民族）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_NATION)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="户口扫描件" prop="householdRegistrationScan">
        <el-input
          v-model="queryParams.householdRegistrationScan"
          placeholder="请输入户口扫描件"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="户籍类型（农村、城镇）" prop="householdType">
        <el-select
          v-model="queryParams.householdType"
          placeholder="请选择户籍类型（农村、城镇）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_HOUSEHOLD_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="户籍地" prop="householdAddress">
        <el-input
          v-model="queryParams.householdAddress"
          placeholder="请输入户籍地"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="政治面貌（共青团员、中共预备党员、中共党员、群众、其他）" prop="politicalStatus">
        <el-select
          v-model="queryParams.politicalStatus"
          placeholder="请选择政治面貌（共青团员、中共预备党员、中共党员、群众、其他）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_POLITICAL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="婚姻状况（未婚、已婚未育、已婚已育）" prop="maritalStatus">
        <el-select
          v-model="queryParams.maritalStatus"
          placeholder="请选择婚姻状况（未婚、已婚未育、已婚已育）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_MARITAL_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="关系1（父母、夫妻、兄弟、姊妹、朋友、其他）" prop="relationship1">
        <el-select
          v-model="queryParams.relationship1"
          placeholder="请选择关系1（父母、夫妻、兄弟、姊妹、朋友、其他）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELATIONSHIP)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="联系人姓名1" prop="contactName1">
        <el-input
          v-model="queryParams.contactName1"
          placeholder="请输入联系人姓名1"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="联系手机号1" prop="contactPhone1">
        <el-input
          v-model="queryParams.contactPhone1"
          placeholder="请输入联系手机号1"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="关系2（父母、夫妻、兄弟、姊妹、朋友、其他）" prop="relationship2">
        <el-select
          v-model="queryParams.relationship2"
          placeholder="请选择关系2（父母、夫妻、兄弟、姊妹、朋友、其他）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELATIONSHIP)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="联系人姓名2" prop="contactName2">
        <el-input
          v-model="queryParams.contactName2"
          placeholder="请输入联系人姓名2"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="联系手机号2" prop="contactPhone2">
        <el-input
          v-model="queryParams.contactPhone2"
          placeholder="请输入联系手机号2"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="工商银行开户支行" prop="bankBranch">
        <el-input
          v-model="queryParams.bankBranch"
          placeholder="请输入工商银行开户支行"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="工资卡卡号" prop="salaryCardNumber">
        <el-input
          v-model="queryParams.salaryCardNumber"
          placeholder="请输入工资卡卡号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="账户名与本人关系（父亲、母亲）" prop="accountRelationship">
        <el-select
          v-model="queryParams.accountRelationship"
          placeholder="请选择账户名与本人关系（父亲、母亲）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_RELATIONSHIP)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="敬老费银行卡户名" prop="pensionCardHolder">
        <el-input
          v-model="queryParams.pensionCardHolder"
          placeholder="请输入敬老费银行卡户名"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="敬老费银行账号" prop="pensionAccountNumber">
        <el-input
          v-model="queryParams.pensionAccountNumber"
          placeholder="请输入敬老费银行账号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="敬老费开户行网点" prop="pensionBankBranch">
        <el-input
          v-model="queryParams.pensionBankBranch"
          placeholder="请输入敬老费开户行网点"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="五险缴纳情况（未缴纳过、已缴纳过）" prop="insuranceStatus">
        <el-select
          v-model="queryParams.insuranceStatus"
          placeholder="请选择五险缴纳情况（未缴纳过、已缴纳过）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_INSURANCE_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="1寸白底照（当未缴纳五险一金，需要上传）" prop="oneInchPhoto">
        <el-input
          v-model="queryParams.oneInchPhoto"
          placeholder="请输入1寸白底照（当未缴纳五险一金，需要上传）"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="离职证明扫描件" prop="resignationCertScan">
        <el-input
          v-model="queryParams.resignationCertScan"
          placeholder="请输入离职证明扫描件"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="最高学历" prop="highestEducation">
        <el-input
          v-model="queryParams.highestEducation"
          placeholder="请输入最高学历"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="学制类型（全日制、非全日制）" prop="educationSystemType">
        <el-select
          v-model="queryParams.educationSystemType"
          placeholder="请选择学制类型（全日制、非全日制）"
          clearable
          class="!w-240px"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.HRM_EDUCATION_SYSTEM_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="学历扫描件" prop="educationCertificateScan">
        <el-input
          v-model="queryParams.educationCertificateScan"
          placeholder="请输入学历扫描件"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择状态"
          clearable
          class="!w-240px"
        >
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="部门ID" prop="deptId">
        <el-input
          v-model="queryParams.deptId"
          placeholder="请输入部门ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['hrm:user:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['hrm:user:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="唯一主键" align="center" prop="id" />
      <el-table-column label="用户登录账号IDsys_user表" align="center" prop="acctId" />
      <el-table-column label="员工编号" align="center" prop="userNo" />
      <el-table-column label="员工姓名" align="center" prop="realName" />
      <el-table-column label="手机号" align="center" prop="phone" />
      <el-table-column label="邮箱" align="center" prop="email" />
      <el-table-column label="入职日期" align="center" prop="employmentDate" />
      <el-table-column label="转正日期" align="center" prop="regularizationDate" />
      <el-table-column label="岗位Id" align="center" prop="postId" />
      <el-table-column label="职级" align="center" prop="postLevel">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_POST_RANK" :value="scope.row.postLevel" />
        </template>
      </el-table-column>
      <el-table-column label="档级" align="center" prop="gradeLevel">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_GRADE_LEVEL" :value="scope.row.gradeLevel" />
        </template>
      </el-table-column>
      <el-table-column label="聘用形式（全职、见习、实习、劳务、联创、其他）" align="center" prop="employType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_EMPLOY_TYPE" :value="scope.row.employType" />
        </template>
      </el-table-column>
      <el-table-column label="试用开始日期" align="center" prop="trialStartDate" />
      <el-table-column label="试用结束日期" align="center" prop="trialEndDate" />
      <el-table-column label="试用期限（月）" align="center" prop="probationPeriod" />
      <el-table-column label="合同开始日期" align="center" prop="contractStartDate" />
      <el-table-column label="合同结束日期" align="center" prop="contractEndDate" />
      <el-table-column label="合同期限（年）" align="center" prop="contractTerm" />
      <el-table-column label="性别（男、女、其他）" align="center" prop="gender">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.SYSTEM_USER_SEX" :value="scope.row.gender" />
        </template>
      </el-table-column>
      <el-table-column label="年龄" align="center" prop="age" />
      <el-table-column label="简历附件" align="center" prop="resume" />
      <el-table-column label="形象照" align="center" prop="workPhoto" />
      <el-table-column label="身份证人像" align="center" prop="idCardFaceSide" />
      <el-table-column label="身份证国徽" align="center" prop="idCardNationalEmblemSide" />
      <el-table-column label="现住址" align="center" prop="currentAddress" />
      <el-table-column label="身份证号" align="center" prop="idCardNumber" />
      <el-table-column label="出生日期" align="center" prop="birthDate" />
      <el-table-column label="发证机关" align="center" prop="issuingAuthority" />
      <el-table-column label="民族（56个民族）" align="center" prop="nation">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_NATION" :value="scope.row.nation" />
        </template>
      </el-table-column>
      <el-table-column label="户口扫描件" align="center" prop="householdRegistrationScan" />
      <el-table-column label="户籍类型（农村、城镇）" align="center" prop="householdType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_HOUSEHOLD_TYPE" :value="scope.row.householdType" />
        </template>
      </el-table-column>
      <el-table-column label="户籍地" align="center" prop="householdAddress" />
      <el-table-column label="政治面貌（共青团员、中共预备党员、中共党员、群众、其他）" align="center" prop="politicalStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_POLITICAL_STATUS" :value="scope.row.politicalStatus" />
        </template>
      </el-table-column>
      <el-table-column label="婚姻状况（未婚、已婚未育、已婚已育）" align="center" prop="maritalStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_MARITAL_STATUS" :value="scope.row.maritalStatus" />
        </template>
      </el-table-column>
      <el-table-column label="关系1（父母、夫妻、兄弟、姊妹、朋友、其他）" align="center" prop="relationship1">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_RELATIONSHIP" :value="scope.row.relationship1" />
        </template>
      </el-table-column>
      <el-table-column label="联系人姓名1" align="center" prop="contactName1" />
      <el-table-column label="联系手机号1" align="center" prop="contactPhone1" />
      <el-table-column label="关系2（父母、夫妻、兄弟、姊妹、朋友、其他）" align="center" prop="relationship2">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_RELATIONSHIP" :value="scope.row.relationship2" />
        </template>
      </el-table-column>
      <el-table-column label="联系人姓名2" align="center" prop="contactName2" />
      <el-table-column label="联系手机号2" align="center" prop="contactPhone2" />
      <el-table-column label="工商银行开户支行" align="center" prop="bankBranch" />
      <el-table-column label="工资卡卡号" align="center" prop="salaryCardNumber" />
      <el-table-column label="账户名与本人关系（父亲、母亲）" align="center" prop="accountRelationship">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_RELATIONSHIP" :value="scope.row.accountRelationship" />
        </template>
      </el-table-column>
      <el-table-column label="敬老费银行卡户名" align="center" prop="pensionCardHolder" />
      <el-table-column label="敬老费银行账号" align="center" prop="pensionAccountNumber" />
      <el-table-column label="敬老费开户行网点" align="center" prop="pensionBankBranch" />
      <el-table-column label="五险缴纳情况（未缴纳过、已缴纳过）" align="center" prop="insuranceStatus">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_INSURANCE_STATUS" :value="scope.row.insuranceStatus" />
        </template>
      </el-table-column>
      <el-table-column label="1寸白底照（当未缴纳五险一金，需要上传）" align="center" prop="oneInchPhoto" />
      <el-table-column label="离职证明扫描件" align="center" prop="resignationCertScan" />
      <el-table-column label="最高学历" align="center" prop="highestEducation" />
      <el-table-column label="学制类型（全日制、非全日制）" align="center" prop="educationSystemType">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.HRM_EDUCATION_SYSTEM_TYPE" :value="scope.row.educationSystemType" />
        </template>
      </el-table-column>
      <el-table-column label="学历扫描件" align="center" prop="educationCertificateScan" />
      <el-table-column label="状态" align="center" prop="status" />
      <el-table-column label="部门ID" align="center" prop="deptId" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['hrm:user:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['hrm:user:delete']"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <UserForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { UserApi, UserVO } from '@/api/hrm/user'
import UserForm from './UserForm.vue'

/** 员工档案信息 列表 */
defineOptions({ name: 'User' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<UserVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  acctId: undefined,
  userNo: undefined,
  realName: undefined,
  phone: undefined,
  email: undefined,
  employmentDate: [],
  regularizationDate: [],
  postId: undefined,
  postLevel: undefined,
  gradeLevel: undefined,
  employType: undefined,
  trialStartDate: [],
  trialEndDate: [],
  probationPeriod: undefined,
  contractStartDate: [],
  contractEndDate: [],
  contractTerm: undefined,
  gender: undefined,
  age: undefined,
  resume: undefined,
  workPhoto: undefined,
  idCardFaceSide: undefined,
  idCardNationalEmblemSide: undefined,
  currentAddress: undefined,
  idCardNumber: undefined,
  birthDate: [],
  issuingAuthority: undefined,
  nation: undefined,
  householdRegistrationScan: undefined,
  householdType: undefined,
  householdAddress: undefined,
  politicalStatus: undefined,
  maritalStatus: undefined,
  relationship1: undefined,
  contactName1: undefined,
  contactPhone1: undefined,
  relationship2: undefined,
  contactName2: undefined,
  contactPhone2: undefined,
  bankBranch: undefined,
  salaryCardNumber: undefined,
  accountRelationship: undefined,
  pensionCardHolder: undefined,
  pensionAccountNumber: undefined,
  pensionBankBranch: undefined,
  insuranceStatus: undefined,
  oneInchPhoto: undefined,
  resignationCertScan: undefined,
  highestEducation: undefined,
  educationSystemType: undefined,
  educationCertificateScan: undefined,
  status: undefined,
  deptId: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await UserApi.getUserPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await UserApi.deleteUser(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await UserApi.exportUser(queryParams)
    download.excel(data, '员工档案信息.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>