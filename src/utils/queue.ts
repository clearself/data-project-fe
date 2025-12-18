export class Queue {
  private items: Array<any> = []

  // 向队列添加元素（一个或多个）
  public enqueue(element: any): void {
    if (Array.isArray(element)) this.items = this.items.concat(element)
    else this.items.push(element)
  }

  // 从队列移除元素
  public dequeue(): any {
    return this.items.shift()
  }

  // 返回队列中的第一个元素
  public front(): any {
    return this.items[0]
  }

  // 判断队列是否为空
  public isEmpty(): boolean {
    return this.items.length === 0
  }

  // 返回队列的长度
  public size(): number {
    return this.items.length
  }

  // 清空队列
  public clear(): void {
    this.items = []
  }

  // 打印队列内的所有元素
  public print(): string {
    return JSON.stringify(this.items)
  }
}
