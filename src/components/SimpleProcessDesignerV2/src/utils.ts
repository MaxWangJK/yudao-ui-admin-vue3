import { TimeUnitType, ApproveType, APPROVE_TYPE } from './consts'
import { SimpleFlowNode, NodeType } from './consts'

// 获取条件节点默认的名称
export const getDefaultConditionNodeName = (index: number, defaultFlow: boolean | undefined): string => {
  if (defaultFlow) {
    return '其它情况'
  }
  return '条件' + (index + 1)
}

// 获取包容分支条件节点默认的名称
export const getDefaultInclusiveConditionNodeName = (index: number, defaultFlow: boolean | undefined): string => {
  if (defaultFlow) {
    return '其它情况'
  }
  return '包容条件' + (index + 1)
}

export const convertTimeUnit = (strTimeUnit: string) => {
  if (strTimeUnit === 'M') {
    return TimeUnitType.MINUTE
  }
  if (strTimeUnit === 'H') {
    return TimeUnitType.HOUR
  }
  if (strTimeUnit === 'D') {
    return TimeUnitType.DAY
  }
  return TimeUnitType.HOUR
}

export const getApproveTypeText = (approveType: ApproveType): string => {
  let approveTypeText = ''
  APPROVE_TYPE.forEach((item) => {
    if (item.value === approveType) {
      approveTypeText = item.label
      return
    }
  })
  return approveTypeText
}

/**
 * 检查节点是否在并行分支内且不在包容分支下
 * @param currentNode 当前节点
 * @param rootNode 流程根节点
 * @returns boolean
 */
export function isNodeInParallelBranch(
  currentNode: SimpleFlowNode,
  rootNode: SimpleFlowNode
): boolean {
  const path = findNodePath(currentNode, rootNode)
  
  // 找到最近的包容分支节点和并行分支节点的位置
  let inclusiveIndex = -1
  let parallelIndex = -1
  
  path.forEach((node, index) => {
    if (node.type === NodeType.INCLUSIVE_BRANCH_NODE) {
      inclusiveIndex = index
    }
    if (node.type === NodeType.PARALLEL_BRANCH_NODE) {
      parallelIndex = index
    }
  })

  // 如果没有并行分支，直接返回 false
  if (parallelIndex === -1) {
    return false
  }

  // 如果有包容分支，且包容分支在并行分支之后，则允许添加条件分支
  // 即：包容分支是并行分支的子节点
  if (inclusiveIndex > parallelIndex) {
    return false
  }

  // 其他情况（在并行分支内且不在包容分支下）不允许添加条件分支
  return true
}

/**
 * 查找从根节点到目标节点的路径
 * @param targetNode 目标节点
 * @param currentNode 当前节点（通常是根节点）
 * @param path 路径数组
 * @returns SimpleFlowNode[]
 */
export function findNodePath(
  targetNode: SimpleFlowNode,
  currentNode: SimpleFlowNode,
  path: SimpleFlowNode[] = []
): SimpleFlowNode[] {
  // 如果找到目标节点，返回路径
  if (currentNode === targetNode) {
    return [...path, currentNode]
  }

  // 检查条件分支节点
  if (currentNode.conditionNodes) {
    for (const conditionNode of currentNode.conditionNodes) {
      // 在当前分支中搜索
      const newPath = [...path, currentNode]
      
      // 检查条件节点本身
      if (conditionNode === targetNode) {
        return [...newPath, conditionNode]
      }

      // 检查条件节点的子节点
      if (conditionNode.childNode) {
        const result = findNodePath(targetNode, conditionNode.childNode, newPath)
        if (result.length > 0) {
          return result
        }
      }
    }
  }

  // 检查子节点
  if (currentNode.childNode) {
    const newPath = [...path, currentNode]
    const result = findNodePath(targetNode, currentNode.childNode, newPath)
    if (result.length > 0) {
      return result
    }
  }

  return []
}
