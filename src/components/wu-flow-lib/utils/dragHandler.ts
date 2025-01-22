interface DragState {
    leftPanelWidth: number;
    rightPanelWidth: number;
    leftPanelVisible: boolean;
    rightPanelVisible: boolean;
}

export function useDragHandler(state: DragState, type: 'left' | 'right') {
    const minWidth = 0
    const maxWidth = 800
    let startX = 0
    let startWidth = 0
    let isDragging = false

    const startDrag = (e: MouseEvent) => {
        const isVisible = type === 'left' ? state.leftPanelVisible : state.rightPanelVisible
        if (!isVisible) return

        isDragging = true
        startX = e.clientX
        startWidth = type === 'left' ? state.leftPanelWidth : state.rightPanelWidth

        document.body.style.userSelect = 'none'
        document.addEventListener('mousemove', onDrag)
        document.addEventListener('mouseup', stopDrag)
    }

    const onDrag = (e: MouseEvent) => {
        if (!isDragging) return

        const containerWidth = window.innerWidth
        const diff = e.clientX - startX

        if (type === 'left') {
            // 左侧面板拖动限制
            const maxAllowedWidth = containerWidth - (state.rightPanelVisible ? state.rightPanelWidth : 0) - 400 // 保留中间面板最小宽度
            const newWidth = Math.min(
                maxAllowedWidth,
                Math.max(minWidth, startWidth + diff)
            )
            state.leftPanelWidth = newWidth
        } else {
            // 右侧面板拖动限制
            const maxAllowedWidth = containerWidth - (state.leftPanelVisible ? state.leftPanelWidth : 0) - 400 // 保留中间面板最小宽度
            const newWidth = Math.min(
                maxAllowedWidth,
                Math.max(minWidth, startWidth - diff)
            )
            state.rightPanelWidth = newWidth
        }
    }

    const stopDrag = () => {
        isDragging = false
        document.body.style.userSelect = ''
        document.removeEventListener('mousemove', onDrag)
        document.removeEventListener('mouseup', stopDrag)
    }

    return {
        startDrag,
        onDrag,
        stopDrag
    }
} 