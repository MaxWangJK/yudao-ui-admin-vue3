<template>
  <ContentWrap style="height: 80vh">
    <div class="common-layout">
      <el-container>
        <el-container>
          <el-aside width="20%">
            <div class="asideTop">
              <el-row>
                <el-col style="display: grid">
                  <!-- <div class="addSession">
                    <Icon icon="ep:plus" />
                    新建会话
                  </div>
                 -->
                  <XButton type="primary" title="新建会话" preIcon="ep:plus" @click="addSession" />
                </el-col>
              </el-row>
            </div>
            <div class="asideFooter">
              <el-row>
                <el-col>
                  <div class="online-person">
                    <!-- <span class="onlin-text">聊天列表</span> -->
                    <div class="person-cards-wrapper">
                      <div
                        class="personList"
                        v-for="personInfo in personList"
                        :key="personInfo.id"
                        @click="clickPerson(personInfo)"
                      >
                        <PersonCard :personInfo="personInfo" :pcCurrent="pcCurrent" />
                      </div>
                    </div>
                  </div>
                </el-col>
              </el-row>
            </div>
          </el-aside>
          <el-container>
            <el-main>
              <div class="main">
                <ChatWindow :frinedInfo="chatWindowInfo" @person-cardSort="personCardSort"
              /></div>
            </el-main>
            <el-footer>
              <div class="footer">
                <div class="chatInputs">
                  <div class="emoji-content"> </div>
                  <input class="inputs" />
                  <!-- <input class="inputs" v-model="inputMsg" @keyup.enter="sendText" /> -->
                  <!-- <div class="send boxinput" @click="sendText"> -->
                  <div class="send boxinput">
                    <img src="@/assets/imgs/rocket.png" alt="" />
                  </div>
                </div>
              </div>
            </el-footer>
          </el-container>
        </el-container>
      </el-container>
    </div>
  </ContentWrap>
</template>

<script setup lang="ts">
import PersonCard from './PersonCard.vue'
import ChatWindow from './chatwindow.vue'
// 聊天列表
const personList = ref([
  {
    id: 1,
    name: 'qq'
  },
  {
    id: 2,
    name: 'ww'
  },
  {
    id: 3,
    name: 'ee'
  },
  {
    id: 4,
    name: 'rr'
  },
  {
    id: 5,
    name: 'tt'
  },
  {
    id: 6,
    name: 'yy'
  },
  {
    id: 7,
    name: 'uu'
  },
  {
    id: 8,
    name: 'ii'
  },
  {
    id: 9,
    name: 'oo'
  },
  {
    id: 10,
    name: 'pp'
  }
])
const pcCurrent = ref('')
// 聊天页面
const chatWindowInfo = ref({})
const personCardSort = (item) => {
  console.log(item, '聊天页面回显')
}
// 新建会话
const addSession = () => {
  console.log('新建会话')
}
const clickPerson = (item) => {
  console.log(item, '点击某个信息记录')
}
</script>

<style scoped>
.common-layout {
  /* border: 1px black solid; */
  height: 75vh;
}
.asideTop {
  height: 3vh;
  margin: 10px;
  /* border: 1px solid black; */
}
.addSession {
  width: 100%;
  height: 100%;
}
.asideFooter {
  height: 65vh;
  margin: 10px;
  /* border: 1px solid black; */
}
.online-person {
  overflow: auto;
  height: 600px;
  /* margin-top: 100px; */
}
/* .onlin-text {
  padding-left: 10px;
  color: rgb(176, 178, 189);
} */
.person-cards-wrapper {
  padding-left: 10px;
  /* height: 65vh; */
  /* margin-top: 20px; */
  overflow: hidden;
  /* overflow-y: scroll; */
  box-sizing: border-box;
}
person-cards-wrapper::-webkit-scrollbar {
  width: 0px; /* Safari,Chrome 隐藏滚动条 */
  height: 0px; /* Safari,Chrome 隐藏滚动条 */
  display: none; /* 移动端、pad 上Safari，Chrome，隐藏滚动条 */
  background-color: #ffffff;
}
.footer {
  width: 100%;
  height: 20%;
}
.chatInputs {
  width: 100%;
  /* margin: 3%; */
  display: flex;
}
.boxinput {
  width: 50px;
  height: 50px;
  background-color: rgb(66, 70, 86);
  border-radius: 15px;
  border: 1px solid rgb(80, 85, 103);
  position: relative;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-content: center;
  align-items: center;
}
.boxinput img {
  width: 30px;
  height: 30px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
.emoji {
  transition: 0.3s;
}
.emoji:hover {
  background-color: rgb(46, 49, 61);
  border: 1px solid rgb(71, 73, 82);
}
.inputs {
  width: 100%;
  height: 50px;
  background-color: rgb(66, 70, 86);
  border-radius: 15px;
  border: 2px solid rgb(34, 135, 225);
  /* padding: 10px; */
  box-sizing: border-box;
  transition: 0.2s;
  font-size: 20px;
  color: #fff;
  font-weight: 100;
  margin: 0 20px;
}
.inputs:focus {
  outline: none;
}
.send {
  background-color: rgb(29, 144, 245);
  border: 0;
  transition: 0.3s;
  box-shadow: 0px 0px 5px 0px rgba(0, 136, 255);
}
.send:hover {
  box-shadow: 0px 0px 10px 0px rgba(0, 136, 255);
}
.main {
  flex: 1;
  padding-right: 30px;
}

.main .showIcon {
  position: absolute;
  top: calc(50% - 150px); /*垂直居中 */
  left: calc(50% - 50px); /*水平居中 */
}
.main .showIcon .icon-snapchat {
  width: 300px;
  height: 300px;
  font-size: 300px;
  /* // color: rgb(28, 30, 44); */
}
</style>
