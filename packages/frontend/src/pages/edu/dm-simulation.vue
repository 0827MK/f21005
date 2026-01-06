<template>
  <div class="dm-simulation">
    <div v-if="!selectedScenario" class="scenario-select">
      <h1 class="main-title">📱 SNSトラブル学習</h1>
      <p class="subtitle">事例を選んでスタート！</p>
      <div class="scenario-buttons">
        <button
          v-for="s in scenarios"
          :key="s.id"
          @click="startScenario(s)"
          class="scenario-card"
        >
          <div class="scenario-info">
            <span class="card-title">{{ s.title }}</span>
            <span class="card-desc">{{ s.description }}</span>
          </div>
          <span class="arrow">▶</span>
        </button>
      </div>
    </div>

    <div v-else class="dm-screen">
      <div class="inst-header">
        <button class="back-icon" @click="reset">＜</button>
        <div class="user-meta">
          <div class="header-avatar">{{ selectedScenario.title.charAt(0) }}</div>
          <span class="header-username">{{ selectedScenario.title }}</span>
        </div>
      </div>

      <div class="chat-body" ref="messageContainer">
        <div v-for="(msg, idx) in displayedMessages" :key="idx">
          
          <div v-if="msg.type === 'system'" class="system-msg-row">
            <span class="system-msg-text">{{ msg.text }}</span>
          </div>

          <div v-else :class="['msg-row', msg.sender === 'self' ? 'is-me' : 'is-other']">
            <div v-if="msg.sender !== 'self'" class="msg-avatar">
              {{ msg.avatar?.charAt(0) }}
            </div>
            
            <div class="msg-content-wrapper">
              <div class="msg-bubble">
                {{ msg.text }}
              </div>
              <span v-if="msg.time" class="msg-time">{{ msg.time }}</span>
            </div>
          </div>

        </div>

        <div v-if="isTyping" class="msg-row is-other">
          <div class="msg-avatar">?</div>
          <div class="msg-bubble typing-dots">● ● ●</div>
        </div>
      </div>

      <transition name="slide-up">
        <div v-if="showChoices" class="inst-choices">
          <p class="choice-label">あなたならどうする？</p>
          <button
            v-for="(choice, idx) in selectedScenario.choices"
            :key="idx"
            @click="selectChoice(choice)"
            class="choice-btn"
          >
            {{ choice.text }}
          </button>
        </div>
      </transition>
    </div>

    <transition name="fade">
      <div v-if="popup.visible" class="review-overlay">
        <div class="review-sheet">
          <div :class="['risk-tag', getRiskClass(popup.choice.risk)]">
            危険度：{{ popup.choice.risk }}
          </div>
          <h2 class="choice-result">「{{ popup.choice.text }}」</h2>
          
          <div class="review-text">
            <p class="section-label">【解説】</p>
            <p>{{ popup.choice.comment }}</p>
            <div class="action-guide">
              <p class="guide-title">🌟 望ましい行動</p>
              <p>{{ popup.choice.bestAction }}</p>
            </div>
          </div>

          <button class="finish-btn" @click="reset">タイトルへ戻る</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { scenarios } from './scenarios/index'

const selectedScenario = ref<any>(null)
const displayedMessages = ref<any[]>([])
const showChoices = ref(false)
const isTyping = ref(false)
const messageContainer = ref<HTMLElement | null>(null)
const popup = ref({ visible: false, choice: null as any })

async function startScenario(scenario: any) {
  selectedScenario.value = scenario
  displayedMessages.value = []
  showChoices.value = false
  await playMessage(0)
}

async function playMessage(index: number) {
  const msgs = selectedScenario.value.messages
  if (index >= msgs.length) {
    showChoices.value = true
    scrollToBottom()
    return
  }

  const msg = msgs[index]

  // システムメッセージの場合は少し溜めて表示
  if (msg.type === 'system') {
    await new Promise(r => setTimeout(r, 800))
    displayedMessages.value.push(msg)
    scrollToBottom()
    setTimeout(() => playMessage(index + 1), 1500) // 次まで少し長く待つ
    return
  }

  // 相手のメッセージの場合は入力中演出
  if (msg.sender === 'other') {
    isTyping.value = true
    scrollToBottom()
    await new Promise(r => setTimeout(r, 1800)) // ゆっくり読む時間
    isTyping.value = false
  }

  displayedMessages.value.push(msg)
  scrollToBottom()
  
  // 次のメッセージへ
  setTimeout(() => playMessage(index + 1), 1200)
}

function scrollToBottom() {
  nextTick(() => {
    if (messageContainer.value) {
      messageContainer.value.scrollTop = messageContainer.value.scrollHeight
    }
  })
}

function selectChoice(choice: any) {
  popup.value.choice = choice
  popup.value.visible = true
}

function reset() {
  selectedScenario.value = null
  displayedMessages.value = []
  showChoices.value = false
  popup.value.visible = false
}

function getRiskClass(risk: string) {
  if (risk === '高' || risk === '高い') return 'risk-h'
  if (risk === '中' || risk === '普通') return 'risk-m'
  return 'risk-l'
}
</script>

<style scoped>
/* 全体レイアウト */
.dm-simulation {
  max-width: 600px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
}

/* 選択画面 */
.scenario-select { padding: 50px 25px; text-align: center; overflow-y: auto; }
.main-title { font-size: 2.8rem; margin-bottom: 15px; font-weight: 800; }
.subtitle { color: #666; margin-bottom: 45px; font-size: 1.4rem;}
.scenario-buttons { display: flex; flex-direction: column; gap: 20px; }
.scenario-card {
  width: 100%; display: flex; align-items: center; justify-content: space-between;
  padding: 30px; border-radius: 25px; background: #f9fafb; border: 2px solid #e5e7eb;
  cursor: pointer; text-align: left; transition: all 0.2s;
}
.scenario-card:hover { border-color: #0095f6; transform: translateY(-2px); }
.card-title { display: block; font-size: 1.7rem; font-weight: bold; margin-bottom: 8px; color: #111; }
.card-desc { color: #6b7280; font-size: 1.1rem; line-height: 1.4; }
.arrow { color: #0095f6; font-size: 2rem; font-weight: bold; }

/* DM画面 */
.dm-screen { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.inst-header { padding: 20px; border-bottom: 1px solid #eee; display: flex; align-items: center; background: #fff; }
.back-icon { border: none; background: none; font-size: 2.5rem; cursor: pointer; margin-right: 20px; color: #000; }
.header-username { font-weight: bold; font-size: 1.5rem; }
.header-avatar { width: 40px; height: 40px; background: #efefef; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px; font-weight: bold; }

.chat-body { flex: 1; overflow-y: auto; padding: 25px; background: #fff; display: flex; flex-direction: column; gap: 15px; scroll-behavior: smooth; }

/* メッセージ・時刻・システムメッセージ */
.system-msg-row { text-align: center; margin: 20px 0; }
.system-msg-text {
  background: rgba(0,0,0,0.05); color: #666; font-size: 0.95rem;
  padding: 6px 14px; border-radius: 12px; font-weight: bold;
}

.msg-row { display: flex; align-items: flex-end; gap: 10px; max-width: 90%; }
.is-me { align-self: flex-end; flex-direction: row-reverse; }
.msg-avatar { width: 42px; height: 42px; background: #f3f4f6; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0; }

.msg-content-wrapper { display: flex; flex-direction: column; }
.msg-bubble { padding: 14px 20px; border-radius: 24px; font-size: 1.25rem; line-height: 1.5; word-break: break-word; }
.is-other .msg-bubble { background: #efefef; color: #000; border-bottom-left-radius: 4px; }
.is-me .msg-bubble { background: #0095f6; color: #fff; border-bottom-right-radius: 4px; }

.msg-time { font-size: 0.8rem; color: #aaa; margin-top: 4px; }
.is-me .msg-time { text-align: right; margin-right: 5px; }
.is-other .msg-time { text-align: left; margin-left: 5px; }

/* 選択肢 */
.inst-choices { padding: 30px; border-top: 2px solid #f3f4f6; background: #fff; }
.choice-label { text-align: center; color: #4b5563; font-size: 1.1rem; margin-bottom: 20px; font-weight: bold; }
.choice-btn {
  width: 100%; padding: 22px; margin-bottom: 12px; border: 2px solid #0095f6;
  background: #fff; color: #0095f6; border-radius: 40px; font-size: 1.35rem; font-weight: bold; cursor: pointer;
}
.choice-btn:hover { background: #f0f9ff; }

/* ポップアップ */
.review-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 100; }
.review-sheet { background: #fff; width: 95%; max-width: 550px; border-radius: 35px; padding: 40px; max-height: 85vh; overflow-y: auto; }
.risk-tag { display: inline-block; padding: 8px 18px; border-radius: 12px; color: #fff; font-weight: bold; font-size: 1.2rem; margin-bottom: 20px; }
.risk-h { background: #ef4444; } /* High Risk Red */
.risk-m { background: #f59e0b; } /* Medium Risk Orange */
.risk-l { background: #10b981; } /* Low Risk Green */

.choice-result { font-size: 1.6rem; margin-bottom: 25px; color: #111; line-height: 1.3; }
.section-label { font-weight: bold; font-size: 1.2rem; margin-bottom: 8px; color: #374151; }
.review-text { font-size: 1.25rem; line-height: 1.7; color: #1f2937; text-align: left; }
.action-guide { background: #f0f9ff; padding: 25px; border-radius: 20px; margin-top: 25px; border-left: 6px solid #0095f6; }
.guide-title { font-weight: bold; color: #0095f6; margin-bottom: 10px; font-size: 1.3rem; }
.finish-btn { width: 100%; padding: 22px; background: #111; color: #fff; border: none; border-radius: 20px; font-size: 1.4rem; font-weight: bold; margin-top: 35px; cursor: pointer; }

/* アニメーション */
.slide-up-enter-active { transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
.slide-up-enter-from { transform: translateY(100%); }
.fade-enter-active { transition: opacity 0.3s; }
.fade-enter-from { opacity: 0; }
.typing-dots { color: #9ca3af; letter-spacing: 4px; font-size: 1.1rem; }
</style>