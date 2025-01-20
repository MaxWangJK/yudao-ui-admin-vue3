<template>
	<div>
		<div :style="'width:'+(width+2)+'px;height:'+(height+2)+'px;padding:1px'">
			<el-image :src='`${fileTypes[type]}`' fit="cover" :style="'width:'+(width-2)+'px;height:'+(height-2)+'px;'" />
		</div>
		<div :title="fileName" :style="'width:'+(width-2)+'px;font-size:'+fontSize+'px'" class="fileName">{{fileName}}</div>
	</div>
</template>

<script lang="ts" setup>
import { propTypes } from '@/utils/propTypes'
	
  defineOptions({ name: 'InfraIconForFiles' })

	
  const props = defineProps({
    type: propTypes.string.def('other'),
    fileName: propTypes.string.isRequired,
    width: propTypes.number.def(6),
    height: propTypes.number.def(6),
    fontSize:propTypes.number.def(0.7)
  })

  import deleteFile from "@/assets/svgs/file_type_svg/huishouzhan.svg"
  import rename from "@/assets/svgs/file_type_svg/mingming.svg"
  import move from "@/assets/svgs/file_type_svg/yidongwenjian.svg"

  import ai from "@/assets/svgs/file_type_svg/ai.svg"
  import excel from "@/assets/svgs/file_type_svg/excel.svg"
  import gif from "@/assets/svgs/file_type_svg/gif.svg"
  import html from "@/assets/svgs/file_type_svg/html.svg"
  import image from "@/assets/svgs/file_type_svg/image.svg"
  import pdf from "@/assets/svgs/file_type_svg/pdf.svg"
  import ppt from "@/assets/svgs/file_type_svg/PPT.svg"
  import psd from "@/assets/svgs/file_type_svg/PSD.svg"
  import video from "@/assets/svgs/file_type_svg/video.svg"
  import svg from "@/assets/svgs/file_type_svg/SVG.svg"
  import txt from "@/assets/svgs/file_type_svg/txt.svg"
  import other from "@/assets/svgs/file_type_svg/weizhiwenjian.svg"
  import folder from "@/assets/svgs/file_type_svg/wenjianjia.svg"
  import word from "@/assets/svgs/file_type_svg/word.svg"
  import zip from "@/assets/svgs/file_type_svg/zip.svg"
  import audio from "@/assets/svgs/file_type_svg/audio.svg"

  const fileTypes = ref({
    'delete': deleteFile,
    'rename': rename,
    'move': move,

    'ai': ai,
    'excel': excel,
    'gif': gif,
    'html': html,
    'image/png': image,
    'pdf': pdf,
    'ppt': ppt,
    'psd': psd,
    'video': video,
    'svg': svg,
    'txt': txt,
    'other': other,
    'folder': folder,
    'word': word,
    'zip': zip,
    'audio': audio
	})


</script>

<style scoped>
	.image {
		margin: auto;
	}

	.fileName {
		text-align: center;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		word-break: break-all;
	}

</style>
