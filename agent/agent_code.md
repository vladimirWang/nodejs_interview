## 初级
1. 请写出一个最简单的 Agent 工具函数（Python）
要求：接收一个数字参数，返回它的平方。
```py
from langchain_core.tools import tool
@tool(description="这是一个计算平方的工具")
def square(num: int) -> int:
    return num * num
```
2. 什么是 Tool Calling？写一段伪代码表示 Agent 调用工具的流程。
```plaintext
用户提问 → 大模型分析 → 判断是否需要调用工具
如果需要：
   选择工具 → 传入参数 → 执行工具 → 获取结果
最后用结果生成回答
```
3. 写一段代码：给大模型添加历史对话记忆（最简单版本）。
```py
# 历史对话列表（短期记忆）
history = []

def chat(question):
    # 把历史 + 新问题一起传给大模型
    prompt = "\n".join(history) + "\n用户：" + question
    
    # 调用大模型得到回答
    answer = llm(prompt)
    
    # 保存到历史
    history.append("用户：" + question)
    history.append("AI：" + answer)
    
    return answer
```
4. 写一段代码：实现 ReAct 的核心三步骤：Thought → Action → Observation
```plaintext
1. Thought（思考）：用户问的是天气，我需要查天气工具。
2. Action（行动）：调用 get_weather(city="北京")
3. Observation（观测）：工具返回“北京晴天 25 度”
```
5. 写一个函数：接收用户问题，从向量库召回相关文档（伪代码即可）。
6. 什么是 RAG？用 5 行以内代码写出 RAG 流程。
7. 写一段代码：让 Agent 判断什么时候需要调用工具，什么时候直接回答。
```py
def agent_think(question):
    if "查天气" in question or "算日期" in question:
        return "调用工具"
    else:
        return "直接回答"
```
8. 写一个简单的 Agent 主循环（while 循环）。
```py
while True:
    question = input("用户：")
    if question == "退出": break

    # 思考 → 执行 → 回答
    thought = llm("思考：" + question)
    action = run_tool(thought)
    answer = llm(f"结果：{action}")
    print("AI：", answer)
```
9.  写代码：给工具调用加参数校验，比如必须传用户名、用户 ID。
```py
from pydantic import BaseModel, Field
from langchain_core.tools import tool

class UserSchema(BaseModel):
    username: str=Field(description="用户名")
    id: int = Field(description="用户id")

@tool("这是一个查询会员到期日的工具", args_schema=UserSchema)
def fn(username: str, id: int) -> str:
    return '2020-01-09'
```
10.  用代码解释：Agent 里的 “长期记忆” 和 “短期记忆” 区别（伪代码）。
11.  给agent加history的那个类要实现哪些接口和属性
12.  智能客服的多轮对话怎么设计
> 从对话状态，每轮解析，决策与动作三个角度去设计方案。对话状态：当前处在哪个业务环节、已经填了哪些槽位（时间、门店、商品等），用结构化状态或状态机维护。每轮解析：对用户输入做意图识别和实体抽取，和当前状态拼在一起。决策与动作：根据"状态 + 本轮意图"决定是继续追问、调用接口、还是转人工，再生成回复。
13. 你会使用哪些对话状态跟踪方法
> 基于槽位的状态机，每个意图对应一组必填槽，槽填满再执行动作，适合流程固定的场景
14. 如何处理用户意图模糊的情况
> 先对意图做置信度判断，置信度低时不要强行选一个意图执行，而是主动澄清。澄清方式可以是：给出几个最可能的意图让用户选、针对缺的关键信息单独追问、或用一句带选项的确认（例如"您是想查询订单，还是想申请退款？"）。可以单独做一个"澄清"子流程，在意图不清时一律走澄清，避免误触发下单、退款等敏感操作