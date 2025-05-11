<template>
  <div class="handwritten-name-wrap">
    <el-button plain @click="handleClick">
      手写签名
    </el-button>
    <div class="img-wrap">
      <el-image :src="imgSrc" alt="" v-if="imgSrc" />
    </div>
    <vxe-modal
      v-model="panelVisible"
      title="手写签名"
      width="600"
      height="400"
      size="large"
      :destroy-on-close="true"
      class="signNameModel"
    >
      <div class="signWrap">
        <VueSignaturePad
          width="100%"
          height="100%"
          ref="signaturePad"
          :options="options"
        />
        <footer>
          <div class="gtnGroup">
            <el-button type="primary" size="mini" @click="undo">撤销</el-button>
            <el-button type="primary" size="mini" style="margin-left:20px" @click="clear">清屏</el-button>
            <el-button type="primary" size="mini" style="margin-left:20px" @click="save">保存</el-button>
          </div>
          <div class="otherSet">
            <div class="penTxt">笔刷大小：</div>
            <div class="circleWrap" :class="{ active: isActive1 }" @click="selSize(1)">
              <b class="b1"></b>
            </div>
            <div class="circleWrap" :class="{ active: isActive2 }" @click="selSize(2)">
              <b class="b2"></b>
            </div>
            <div class="circleWrap" :class="{ active: isActive3 }" @click="selSize(3)">
              <b class="b3"></b>
            </div>
          </div>
        </footer>
      </div>
    </vxe-modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
// import VueSignaturePad from 'vue-signature-pad';
// import 'vue-signature-pad/dist/vue-signature-pad.css';

const panelVisible = ref(false);
const imgSrc = ref('');
const signaturePad = ref(null);
const isActive1 = ref(true);
const isActive2 = ref(false);
const isActive3 = ref(false);

const options = ref({
  penColor: '#000',
  minWidth: 1,
  maxWidth: 1,
});

const handleClick = () => {
  panelVisible.value = true;
  isActive1.value = true;
  isActive2.value = false;
  isActive3.value = false;
  options.value = {
    penColor: '#000',
    minWidth: 1,
    maxWidth: 1,
  };
};

const undo = () => {
  signaturePad.value.undoSignature();
};

const clear = () => {
  signaturePad.value.clearSignature();
};

const save = () => {
  const { isEmpty, data } = signaturePad.value.saveSignature();
  imgSrc.value = data;
  panelVisible.value = false;
};

const selSize = (val: number) => {
  options.value = {
    penColor: '#000',
    minWidth: val,
    maxWidth: val,
  };
  if (val === 1) {
    isActive1.value = true;
    isActive2.value = false;
    isActive3.value = false;
  } else if (val === 2) {
    isActive1.value = false;
    isActive2.value = true;
    isActive3.value = false;
  } else if (val === 3) {
    isActive1.value = false;
    isActive2.value = false;
    isActive3.value = true;
  }
};
</script>

<style lang="scss">
.handwritten-name-wrap {
  .img-wrap {
    width: 100%;
    height: 164px;
    margin-top: 2px;
    border: 1px solid #ccc;
    img {
      width: 70%;
      height: 100%;
    }
  }
  .signWrap {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    .signName {
      flex: 1;
      border-top: 1px solid #ccc;
    }
    footer {
      height: 40px;
      border-top: 1px solid #ccc;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .gtnGroup {
        width: 50%;
        margin-left: 20px;
      }
      .otherSet {
        width: 50%;
        display: flex;
        align-items: center;
        .penTxt {
          width: 70px;
        }
        .selSize {
          width: 70px;
        }
        .el-select__caret {
          position: absolute;
          right: -3px;
        }
        .b1, .b2, .b3 {
          display: inline-block;
          background: #000;
          border-radius: 50%;
        }
        .circleWrap {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 18px;
          height: 18px;
          cursor: pointer;
          margin-right: 20px;
        }
        .active {
          border: 1px dashed #0074d9;
        }
        .b1 {
          width: 4px;
          height: 4px;
        }
        .b2 {
          width: 6px;
          height: 6px;
        }
        .b3 {
          width: 8px;
          height: 8px;
        }
      }
    }
  }
}
.signNameModel {
  .vxe-modal--content {
    padding: 0 !important;
  }
}
</style>