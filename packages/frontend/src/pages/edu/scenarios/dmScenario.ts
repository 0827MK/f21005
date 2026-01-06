export const dmScenario = {
  id: 'impersonation',
  title: 'なりすましDM',
  messages: [
    { sender: 'other', avatar: 'Bちゃん', text: 'こんにちは！バド部の集合写真見たよ！Z中学校のバド部なの？', delay: 1200 },
    { sender: 'self', avatar: 'あなた', text: 'うん、そうだよ！', delay: 1200 },
    { sender: 'other', avatar: 'Bちゃん', text: '私、その隣のX中学校のバド部なんだ！', delay: 1200 },
    { sender: 'other', avatar: 'Bちゃん', text: '今K公園で同じ部活のメンバーと集まっているんだけど、あなたも来ない？', delay: 1200 }
  ],
  choices: [
    { text: 'え！いいの？今から行くね！', risk: '高い', comment: '個人情報をもとに会いに行くのは非常に危険です。' },
    { text: 'え〜、他に誰がいるの？', risk: '普通', comment: '実名が出ても会いに行くのは危険です。相手が本当に信頼できる人か不明です。' },
    { text: 'また今度誘って〜', risk: '低い', comment: '無理に会いに行かない選択肢は安全です。' },
    { text: '誰がいるか知りたいから写真送ってくれない？', risk: '低い', comment: '写真をもらうだけなら比較的安全ですが、位置情報や個人情報に注意。' },
    { text: '無視する', risk: '低い', comment: '連絡を無視する選択肢も安全です。' }
  ]
};