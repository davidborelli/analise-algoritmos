const Heap = require('./MinHeap')

const heap = new Heap()

heap.insert(2)
heap.insert(3)
heap.insert(4)
heap.insert(5)
heap.insert(1)

console.log('Heap size: ', heap.size())
console.log('Heap isEmpty: ', heap.isEmpty())
console.log('Heap min value: ', heap.findMinimum())
