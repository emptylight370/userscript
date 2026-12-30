/**
 * ElementGetter v2.1.0（cxxjackie）的类型声明
 * 通过 @require 引入后暴露全局变量 elmGetter（小写 e），
 * 使用方以 `import type` + `declare const` 收口（同 show_message.d.ts 模式）
 */

/** 选择器模式 */
type SelectorMode = 'css' | 'jquery' | 'xpath';

/** each 回调：isNew 为 false 表示调用时已存在的元素，true 表示监听到的新增元素 */
type EachCallback<T> = (node: T, isNew: boolean) => void | false;

interface ElementGetter {
  /** 当前选择器模式（css / jquery / xpath） */
  readonly currentSelector: SelectorMode;

  /**
   * 异步获取第一个匹配的元素，Promise 只 resolve 不 reject
   * @param selector 选择器（模式由 selector() 决定，默认 CSS）；传数组时并行获取，结果为数组
   * @param parent 查询范围，默认 document；传数字则视为 timeout
   * @param timeout 超时毫秒数，默认 0（不超时）；超时后 resolve onTimeout 回调的返回值（默认 null）
   */
  get<T extends Element = Element>(
    selector: string[],
    parent?: ParentNode,
    timeout?: number,
  ): Promise<(T | null)[]>;
  get<T extends Element = Element>(
    selector: string,
    parent?: ParentNode,
    timeout?: number,
  ): Promise<T | null>;

  /**
   * 遍历已存在元素并持续监听新增元素，返回 false 可终止监听
   * @param selector 选择器
   * @param parent 查询范围，默认 document（第二个参数为函数时省略）
   * @param callback 对每个元素调用；注意 jquery 模式下 node 是 jQuery 对象
   */
  each<T extends Element = Element>(
    selector: string,
    parent: ParentNode,
    callback: EachCallback<T>,
  ): void;
  each<T extends Element = Element>(
    selector: string,
    callback: EachCallback<T>,
  ): void;

  /**
   * 由 HTML 字符串创建元素
   * @param domString HTML 字符串（单个根元素）
   * @param returnList 为 true 时返回 { [元素id]: 元素, 0: 根元素 } 的映射
   * @param parent 传入时将元素插入该父节点，默认不插入文档
   */
  create<T extends Element = Element>(
    domString: string,
    returnList: true,
    parent?: ParentNode,
  ): Record<string, T>;
  create<T extends Element = Element>(
    domString: string,
    parent?: ParentNode,
  ): T | null;

  /**
   * 切换选择器模式并返回实际生效的模式
   * @param desc 'css' | 'xpath' | 'jquery'，或直接传 jQuery 对象；无效值回退 'css'
   */
  selector(desc?: unknown): SelectorMode;

  /**
   * 设置 get 超时的全局默认值
   * @param timeout 超时毫秒数，默认 0（不超时）
   * @param onTimeout 超时回调，入参为 selector；返回非 undefined 值时作为 get 的 resolve 结果
   */
  onTimeout(timeout?: number, onTimeout?: (selector: string) => unknown): void;
}

export const elmGetter: ElementGetter;
