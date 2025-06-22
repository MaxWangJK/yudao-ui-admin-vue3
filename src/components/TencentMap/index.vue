<template>
  <!-- 地图容器 -->
  <div id="map-container" ref="mapContainer"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

// 定义 props
const props = defineProps({
  center: {
    type: Object,
    default: () => ({ lat: 39.984104, lng: 116.307503 })
  },
  zoom: {
    type: Number,
    default: 11
  },
  markers: {
    type: Array,
    default: () => []
  }
})

// 地图实例
const map = ref(null)
const mapContainer = ref(null)
const emit = defineEmits(['map-click'])
let markerLayer = null

const API_KEY = import.meta.env.VITE_APP_TENCENT_MAP_KEY

onMounted(() => {
  const script = document.createElement('script')
  script.src = `https://map.qq.com/api/gljs?v=1.exp&key=${API_KEY}`
  script.onload = initMap
  document.head.appendChild(script)
})

function initMap() {
if (!window.TMap) {
    console.error('腾讯地图API加载失败')
    return
  }
  map.value = new TMap.Map(mapContainer.value, {
    center: new TMap.LatLng(props.center.lat, props.center.lng),
    zoom: props.zoom,
    viewMode: '2D'
  })
  map.value.on('click', (evt) => {
    // 触发自定义事件
    emit('map-click', evt)
  })
  if (props.markers && props.markers.length > 0) {
    addMarkers()
  }
}

function addMarkers() {
  if (!window.TMap || !map.value) return
  removeMarker()
  markerLayer = new TMap.MultiMarker({
    map: map.value,
    styles: {
      "marker": new TMap.MarkerStyle({
        width: 25,
        height: 35,
        anchor: { x: 12.5, y: 35 }
      })
    },
    geometries: props.markers.map(m => ({
      position: new TMap.LatLng(m.position.lat, m.position.lng),
      id: m.id,
      styleId: 'marker'
    }))
  })
}

function removeMarker() {
  if (markerLayer) {
    markerLayer.setMap(null)
    markerLayer = null
  }
}


// 监听 props 变化，动态更新地图
watch(() => props.center, (val) => {
  if (map.value && val) {
    map.value.setCenter(new TMap.LatLng(val.lat, val.lng))
  }
}, { deep: true })

watch(() => props.zoom, (val) => {
  if (map.value && val) {
    map.value.setZoom(val)
  }
})

watch(() => props.markers, () => {
  addMarkers()
}, { deep: true })

onUnmounted(() => {
  if (map.value) {
    map.value.destroy()
  }
})
</script>

<style scoped>
#map-container {
  width: 100%;
  height: 100%;
}
</style>