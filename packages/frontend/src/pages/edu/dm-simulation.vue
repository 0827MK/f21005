<template>
  <div class="dm-simulation">
    <div class="background-layer">
      <div class="bg-char-wrapper left-pos">
        <div class="big-bubble">
          {{ mascotMessage }}
        </div>
        <img :src="mascotLeft" class="bg-char-img" alt="" />
      </div>

      <div class="bg-char-wrapper right-pos">
        <img :src="mascotRight" class="bg-char-img" alt="" />
      </div>
    </div>

    <main class="main-container">

      <div v-if="!isAppLoggedIn" class="view-login">
        <div class="login-card">
          <h1 class="app-title">📱 SNSトラブル学習</h1>
          <p class="login-desc">学習を始めるためにログインしてください</p>

          <div class="login-form">
            <div class="input-group">
              <label>ユーザー名</label>
              <input
                type="text"
                v-model="loginUser"
                placeholder="ユーザー名を入力"
                class="main-input"
              />
            </div>

            <div class="input-group">
              <label>パスワード</label>
              <input
                type="password"
                v-model="loginPass"
                placeholder="パスワードを入力"
                class="main-input"
                @keydown.enter="handleAppLogin"
              />
            </div>

            <p v-if="loginErrorMsg" class="error-msg">{{ loginErrorMsg }}</p>

            <button class="app-login-btn" @click="handleAppLogin">
              ログインして開始
            </button>
          </div>
        </div>
      </div>

      <div v-else-if="!selectedScenario" class="view-select">
        <header class="static-header">
          <div class="mobile-chars">
            <img :src="mascotLeft" class="mobile-char" />
            <img :src="mascotRight" class="mobile-char" />
          </div>
          <h1 class="app-title">📱 SNSトラブル学習</h1>
          <p class="app-subtitle">楽しく安全な使い方を学ぼう</p>
        </header>

        <div class="scroll-content">
          <div class="scenario-list">
            <button
              v-for="s in visibleScenarios"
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

            <p v-if="visibleScenarios.length === 0" class="no-scenario-msg">
              現在学習できるシナリオはありません。<br>管理者設定を確認してください。
            </p>
          </div>

          <div class="admin-area">
            <button class="admin-toggle-btn" @click="openPasswordModal">⚙️ 管理者設定</button>
          </div>
        </div>
      </div>

      <div v-else class="view-dm">
        <div class="dm-header">
          <button class="back-btn" @click="reset">＜ 戻る</button>
          <div class="dm-user-info">
            <div class="dm-avatar-circle">
              {{ selectedScenario.title.charAt(0) }}
            </div>
            <span class="dm-username">{{ selectedScenario.title }}</span>
          </div>
        </div>

        <div class="dm-body" ref="messageContainer">
          <div v-for="(msg, idx) in displayedMessages" :key="idx">
            <div v-if="msg.type === 'system'" class="system-row">
              <span class="system-text">{{ msg.text }}</span>
            </div>

            <div
              v-else
              :class="['msg-row', msg.sender === 'self' ? 'is-me' : 'is-other']"
            >
              <div v-if="msg.sender !== 'self'" class="msg-avatar-icon">
                {{ msg.avatar || '他' }}
              </div>

              <div class="msg-content">
                <div class="msg-bubble">{{ msg.text }}</div>
                <span v-if="msg.time" class="msg-time">{{ msg.time }}</span>
              </div>
            </div>
          </div>

          <div v-if="isTyping" class="msg-row is-other">
            <div class="msg-avatar-icon">…</div>
            <div class="msg-bubble typing">● ● ●</div>
          </div>
        </div>

        <transition name="slide-up">
          <div v-if="showChoices" class="choices-panel">
            <p class="choice-guide">あなたならどう返信する？</p>
            <div class="choices-grid">
              <button
                v-for="(choice, idx) in selectedScenario.choices"
                :key="idx"
                @click="selectChoice(choice)"
                class="choice-btn"
              >
                {{ choice.text }}
              </button>
            </div>
          </div>
        </transition>
      </div>
    </main>

    <transition name="fade">
      <div v-if="popup.visible" class="overlay">
        <div class="review-card">
          <div class="review-chars-header">
            <img :src="mascotLeft" class="review-char" />
            <div class="review-badge-area">
              <div :class="['risk-badge', getRiskClass(popup.choice.risk)]">
                危険度：{{ popup.choice.risk }}
              </div>
            </div>
            <img :src="mascotRight" class="review-char" />
          </div>

          <h2 class="result-title">「{{ popup.choice.text }}」</h2>

          <div class="review-content">
            <div class="review-section">
              <h3>⚠️ ここがポイント</h3>
              <p>{{ popup.choice.comment }}</p>
            </div>

            <div class="review-section best-action">
              <h3>🌟 こうすれば安全！</h3>
              <p>{{ popup.choice.bestAction || popup.choice.comment }}</p>
            </div>
          </div>

          <button class="close-review-btn" @click="reset">
            シナリオ選択へ戻る
          </button>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div v-if="showPasswordModal" class="overlay admin-overlay">
        <div class="admin-panel password-modal">
          <h2>🔑 管理者認証</h2>
          <p class="admin-desc">パスワードを入力してください</p>

          <div class="password-input-wrapper">
            <input
              :type="isPasswordVisible ? 'text' : 'password'"
              v-model="inputPassword"
              placeholder="パスワード"
              class="pass-input"
              @keydown.enter="checkPassword"
            />
            <button class="eye-btn" @click="isPasswordVisible = !isPasswordVisible">
              {{ isPasswordVisible ? '🙈' : '👁️' }}
            </button>
          </div>
          <p v-if="passwordError" class="error-msg">パスワードが違います</p>

          <div class="modal-btns">
            <button class="cancel-btn" @click="closePasswordModal">キャンセル</button>
            <button class="login-btn" @click="checkPassword">OK</button>
          </div>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div v-if="showAdmin" class="overlay admin-overlay">
        <div class="admin-panel">
          <h2>👮 管理者設定</h2>
          <p class="admin-desc">生徒に表示するシナリオを選択してください</p>

          <div class="admin-checklist">
            <label
              v-for="s in scenarios"
              :key="s.id"
              class="admin-item"
            >
              <input
                type="checkbox"
                :value="s.id"
                v-model="enabledScenarioIds"
                @change="saveSettings"
              />
              <span class="admin-check-label">{{ s.title }}</span>
            </label>
          </div>

          <button class="admin-close-btn" @click="showAdmin = false">
            設定を閉じる
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted } from 'vue'
import { scenarios } from './scenarios'
import mascotLeft from '@/assets/edu/mascot-left.png'
import mascotRight from '@/assets/edu/mascot-right.png'

const selectedScenario = ref<any>(null)
const displayedMessages = ref<any[]>([])
const showChoices = ref(false)
const isTyping = ref(false)
const messageContainer = ref<HTMLElement | null>(null)
const popup = ref({ visible: false, choice: null as any })
const mascotMessage = ref('今日はどのトラブルを\n勉強する？')

// --- アプリログイン機能 State ---
const isAppLoggedIn = ref(false)
const loginUser = ref('')
const loginPass = ref('')
const loginErrorMsg = ref('')

function handleAppLogin() {
  if (loginUser.value === 'admin' && loginPass.value === 'password') {
    isAppLoggedIn.value = true
    loginErrorMsg.value = ''
  } else {
    loginErrorMsg.value = 'ユーザー名またはパスワードが違います'
  }
}

// --- 管理者機能 State ---
const showAdmin = ref(false)
const enabledScenarioIds = ref<string[]>(scenarios.map(s => s.id))

// パスワードモーダル用 (管理者設定)
const showPasswordModal = ref(false)
const inputPassword = ref('')
const isPasswordVisible = ref(false)
const passwordError = ref(false)

function openPasswordModal() {
  inputPassword.value = ''
  isPasswordVisible.value = false
  passwordError.value = false
  showPasswordModal.value = true
}

function closePasswordModal() {
  showPasswordModal.value = false
}

function checkPassword() {
  // 管理者設定用パスワード
  if (inputPassword.value === 'misskyedu') {
    showPasswordModal.value = false
    showAdmin.value = true
  } else {
    passwordError.value = true
    inputPassword.value = ''
  }
}

// 表示用シナリオ
const visibleScenarios = computed(() => {
  return scenarios.filter(s => enabledScenarioIds.value.includes(s.id))
})

onMounted(() => {
  // ★ ここでブラウザのタブ名を変更
  document.title = 'SNS体験型教材'

  const saved = localStorage.getItem('edu_scenario_config')
  if (saved) {
    try {
      enabledScenarioIds.value = JSON.parse(saved)
    } catch (e) {
      console.error('設定読み込みエラー', e)
    }
  }
})

function saveSettings() {
  localStorage.setItem('edu_scenario_config', JSON.stringify(enabledScenarioIds.value))
}

// --- シナリオロジック ---
async function startScenario(s: any) {
  selectedScenario.value = s
  displayedMessages.value = []
  showChoices.value = false
  popup.value.visible = false
  mascotMessage.value = 'どんなメッセージが\n来るか見てみよう！'
  await playMessage(0)
}

async function playMessage(index: number) {
  const msgs = selectedScenario.value.messages
  if (index >= msgs.length) {
    showChoices.value = true
    mascotMessage.value = 'あなたなら\nどう返信する？'
    scrollToBottom()
    return
  }

  const msg = msgs[index]

  if (msg.type === 'system') {
    await delay(800)
    displayedMessages.value.push(msg)
    scrollToBottom()
    await delay(1200)
    return playMessage(index + 1)
  }

  if (msg.sender === 'other') {
    isTyping.value = true
    if (!showChoices.value) {
      mascotMessage.value = 'あ、相手が\n入力してるね…'
    }
    scrollToBottom()
    await delay(1500)
    isTyping.value = false
  }

  displayedMessages.value.push(msg)
  scrollToBottom()
  await delay(1000)
  playMessage(index + 1)
}

function selectChoice(choice: any) {
  popup.value.choice = choice
  popup.value.visible = true
  mascotMessage.value = 'この行動のリスクは…\nしっかり確認しよう！'
}

function reset() {
  selectedScenario.value = null
  displayedMessages.value = []
  showChoices.value = false
  popup.value.visible = false
  mascotMessage.value = '今日はどのトラブルを\n勉強する？'
}

function scrollToBottom() {
  nextTick(() => {
    if (messageContainer.value) {
      messageContainer.value.scrollTop = messageContainer.value.scrollHeight
    }
  })
}

function delay(ms: number) {
  return new Promise(r => setTimeout(r, ms))
}

function getRiskClass(risk: string) {
  if (!risk) return 'risk-l'
  if (risk.includes('高') || risk.includes('High')) return 'risk-h'
  if (risk.includes('中') || risk.includes('Mid')) return 'risk-m'
  return 'risk-l'
}
</script>

<style scoped>
/* =========================================
   ベースレイアウト (修正: 強制フルスクリーン)
   ========================================= */
.dm-simulation {
  /* ★MisskeyのUIを隠すためにFixedで全画面化 */
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 10000; /* 最前面に */
  background-color: #f0f4f8;
  overflow-x: hidden;
  font-family: "Helvetica Neue", Arial, "Hiragino Kaku Gothic ProN", sans-serif;
}

/* 背景キャラクター */
.background-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  display: none;
}
@media (min-width: 768px) {
  .background-layer { display: block; }
  .bg-char-wrapper {
    position: absolute;
    bottom: 0;
    width: 25vw;
    max-width: 320px;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: all 0.5s ease;
  }
  .left-pos { left: 8%; }
  .right-pos { right: 8%; }

  .bg-char-img {
    width: 100%;
    height: auto;
    opacity: 0.95;
    filter: drop-shadow(0 0 10px rgba(255,255,255,0.5));
  }
  .big-bubble {
    position: relative;
    background: #fff;
    border: 4px solid #333;
    border-radius: 30px;
    padding: 20px 25px;
    margin-bottom: 15px;
    font-size: 1.4rem;
    font-weight: 900;
    color: #333;
    text-align: center;
    line-height: 1.4;
    box-shadow: 0 5px 15px rgba(0,0,0,0.15);
    white-space: pre-wrap;
    animation: floating 3s ease-in-out infinite;
  }
  .big-bubble::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    margin-left: -12px;
    border-width: 12px;
    border-style: solid;
    border-color: #333 transparent transparent transparent;
  }
}
@keyframes floating {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.main-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 600px;
  height: 100vh;
  margin: 0 auto;
  background: #fff;
  box-shadow: 0 0 30px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
}

/* ログイン画面用スタイル */
.view-login {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%);
  padding: 20px;
}
.login-card {
  background: #fff;
  width: 100%;
  max-width: 400px;
  padding: 40px 30px;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  text-align: center;
}
.login-desc {
  color: #666;
  margin-bottom: 30px;
  font-size: 1rem;
}
.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: left;
}
.input-group label {
  display: block;
  font-weight: bold;
  margin-bottom: 6px;
  color: #333;
  font-size: 1rem;
}
.main-input {
  width: 100%;
  padding: 14px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 1.1rem;
  outline: none;
  transition: border-color 0.2s;
}
.main-input:focus {
  border-color: #0095f6;
}
.app-login-btn {
  width: 100%;
  padding: 16px;
  background: #0095f6;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
}
.app-login-btn:active {
  background: #007bb5;
}

/* シナリオ選択画面 */
.view-select {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(180deg, #e3f2fd 0%, #ffffff 40%);
}
.static-header {
  flex-shrink: 0;
  padding: 30px 20px 20px;
  text-align: center;
  background: rgba(255,255,255,0.6);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(0,0,0,0.05);
}
.mobile-chars {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 15px;
}
.mobile-char {
  width: 100px;
  height: auto;
}
.app-title {
  font-size: 1.8rem;
  font-weight: 900;
  color: #1a3b5c;
  margin: 0 0 5px;
}
.app-subtitle {
  color: #546e7a;
  font-size: 1rem;
}
.scroll-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  padding-bottom: 60px;
}
.scenario-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.scenario-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border: 2px solid #e1e8ed;
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  text-align: left;
}
.scenario-card:active { transform: scale(0.98); }
@media (hover: hover) {
  .scenario-card:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    border-color: #4facfe;
  }
}
.card-title {
  display: block;
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 6px;
}
.card-desc {
  font-size: 0.95rem;
  color: #888;
}
.arrow {
  font-size: 1.4rem;
  color: #4facfe;
  font-weight: bold;
  margin-left: 10px;
}
.no-scenario-msg {
  text-align: center;
  color: #999;
  margin-top: 40px;
  line-height: 1.6;
  font-size: 1rem;
}
.admin-area {
  margin-top: 40px;
  text-align: center;
}
.admin-toggle-btn {
  background: none;
  border: none;
  color: #ccc;
  font-size: 0.95rem;
  cursor: pointer;
  padding: 10px;
}
.admin-toggle-btn:hover { color: #888; }

/* DM画面 */
.view-dm {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
}
.dm-header {
  flex-shrink: 0;
  height: 64px;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  padding: 0 20px;
  background: rgba(255,255,255,0.95);
  position: sticky;
  top: 0;
  z-index: 10;
}
.back-btn {
  font-size: 1.1rem;
  color: #0095f6;
  margin-right: 15px;
  font-weight: bold;
}
.dm-avatar-circle {
  width: 36px; height: 36px;
  background: #ddd;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.9rem;
  margin-right: 10px;
}
.dm-username {
  font-weight: bold;
  font-size: 1.1rem;
}
.dm-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 16px;
  background: #fff;
}
.msg-row {
  display: flex;
  align-items: flex-end;
  margin-bottom: 18px;
  max-width: 85%;
}
.is-other { align-self: flex-start; }
.is-me {
  align-self: flex-end;
  flex-direction: row-reverse;
}
.msg-avatar-icon {
  width: 40px; height: 40px;
  border-radius: 50%;
  background: #eee;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.8rem;
  flex-shrink: 0;
  margin-bottom: 4px;
}
.is-other .msg-avatar-icon { margin-right: 10px; }
.is-me .msg-avatar-icon { display: none; }
.msg-content { display: flex; flex-direction: column; }
.is-me .msg-content { align-items: flex-end; }
.msg-bubble {
  padding: 12px 16px;
  border-radius: 20px;
  font-size: 1.05rem;
  line-height: 1.45;
  word-break: break-word;
}
.is-other .msg-bubble {
  background: #efefef;
  color: #000;
  border-bottom-left-radius: 4px;
}
.is-me .msg-bubble {
  background: #3797f0;
  color: #fff;
  border-bottom-right-radius: 4px;
}
.msg-time {
  font-size: 0.75rem;
  color: #aaa;
  margin-top: 4px;
  margin-left: 4px;
}
.system-row { text-align: center; margin: 20px 0; }
.system-text {
  background: rgba(0,0,0,0.05);
  color: #777;
  font-size: 0.8rem;
  padding: 5px 14px;
  border-radius: 12px;
}
.choices-panel {
  background: #f9f9f9;
  border-top: 1px solid #eee;
  padding: 24px 20px;
  z-index: 20;
}
.choice-guide {
  text-align: center;
  font-weight: bold;
  color: #555;
  margin-bottom: 18px;
  font-size: 1.1rem;
}
.choices-grid { display: flex; flex-direction: column; gap: 12px; }
.choice-btn {
  width: 100%;
  padding: 18px;
  background: #fff;
  border: 1px solid #3797f0;
  color: #3797f0;
  border-radius: 10px;
  font-weight: bold;
  font-size: 1.05rem;
}
.choice-btn:active { background: #3797f0; color: #fff; }

/* 振り返りポップアップ */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.review-card {
  background: #fff;
  width: 100%;
  max-width: 500px;
  border-radius: 24px;
  padding: 36px 24px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.review-chars-header {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 15px;
  margin-bottom: 24px;
  margin-top: -60px;
}
.review-char {
  width: 90px;
  height: auto;
  filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
}
.review-badge-area { margin-bottom: 10px; }
.risk-badge {
  display: inline-block;
  padding: 8px 20px;
  border-radius: 24px;
  color: #fff;
  font-weight: bold;
  font-size: 1.1rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.risk-h { background: #ef4444; }
.risk-m { background: #f59e0b; }
.risk-l { background: #10b981; }
.result-title {
  font-size: 1.4rem;
  color: #333;
  margin-bottom: 28px;
  line-height: 1.4;
  font-weight: bold;
}
.review-content {
  text-align: left;
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 24px;
}
.review-section { margin-bottom: 20px; }
.review-section:last-child { margin-bottom: 0; }
.review-section h3 {
  font-size: 1rem;
  color: #666;
  margin-bottom: 8px;
  border-bottom: 1px dashed #ddd;
  padding-bottom: 4px;
}
.review-section p { font-size: 1.05rem; color: #333; line-height: 1.6; }
.best-action h3 { color: #0095f6; }
.close-review-btn {
  width: 100%;
  padding: 18px;
  background: #333;
  color: #fff;
  border-radius: 12px;
  font-weight: bold;
  font-size: 1.1rem;
}

/* 管理者パネル */
.admin-overlay .admin-panel {
  background: #fff;
  padding: 30px;
  border-radius: 16px;
  width: 90%;
  max-width: 500px;
}
.admin-panel h2 { font-size: 1.5rem; margin-bottom: 10px; }
.admin-desc { color: #666; margin-bottom: 20px; font-size: 1rem; }
.admin-checklist {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 24px;
  border: 1px solid #eee;
  padding: 10px;
  border-radius: 8px;
}
.admin-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
}
.admin-item:hover { background: #f9f9f9; }
.admin-check-label { font-size: 1.1rem; font-weight: bold; }
.admin-close-btn {
  width: 100%;
  padding: 14px;
  background: #0095f6;
  color: #fff;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.1rem;
}

/* パスワード入力用スタイル (共通) */
.password-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  border: 2px solid #ddd;
  border-radius: 8px;
  padding: 0 10px;
  background: #f9f9f9;
}
.password-input-wrapper:focus-within {
  border-color: #0095f6;
  background: #fff;
}
.pass-input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 14px 0;
  font-size: 1.1rem;
  outline: none;
}
.eye-btn {
  background: none;
  border: none;
  font-size: 1.3rem;
  cursor: pointer;
  padding: 10px;
  opacity: 0.6;
}
.eye-btn:hover { opacity: 1; }

.error-msg {
  color: #ef4444;
  font-size: 1rem;
  margin-bottom: 15px;
  font-weight: bold;
}
.modal-btns {
  display: flex;
  gap: 10px;
}
.login-btn {
  flex: 1;
  padding: 14px;
  background: #0095f6;
  color: #fff;
  border-radius: 8px;
  font-weight: bold;
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
}
.cancel-btn {
  flex: 1;
  padding: 14px;
  background: #eee;
  color: #333;
  border-radius: 8px;
  font-weight: bold;
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
}

/* アニメーション */
@keyframes popIn {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.slide-up-enter-active, .slide-up-leave-active { transition: transform 0.3s; }
.slide-up-enter-from, .slide-up-leave-to { transform: translateY(100%); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>