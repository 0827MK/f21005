//金銭トラブル編
export const moneyScenario = {
    id: 'money',
    title: 'クラスメイトからの紹介',
    description: 'お金が倍になる！？palpalリンクの罠',
    messages: [
      { sender: 'other', avatar: 'B', text: 'ねえ！palpalやってる？', time: '19:00' },
      { sender: 'self', avatar: '私', text: 'うん、やってるよ〜。', time: '19:02' },
      { sender: 'other', avatar: 'B', text: 'この人に送ると倍になったの！紹介したいからここから試してみて！', time: '19:03' },
      { sender: 'other', avatar: 'B', text: '心配だったんだけど10円とか100円で試してみたら本当に帰ってきた！', time: '19:03' },
      { sender: 'other', avatar: 'B', text: '【URL: palpal-gift-link.com】', time: '19:03' },
      { sender: 'self', avatar: '私', text: '怪しすぎない？まあ10円くらいなら...。', time: '19:05' },
      { type: 'system', text: 'ーー 10円送金してみる ーー' },
      { type: 'system', text: 'ーー 20円受け取る ーー' },
      { sender: 'other', avatar: 'B', text: 'ね？本当に20円返ってきたでしょ！', time: '19:06' },
      { sender: 'self', avatar: '私', text: 'え！すごい！もう一回やってみる！', time: '19:07' },
      { type: 'system', text: 'ーー 50円送金してみる ーー' },
      { type: 'system', text: 'ーー 100円受け取る ーー' },
      { sender: 'other', avatar: 'B', text: 'ほら、ちゃんと100円になった！', time: '19:08' },
      { sender: 'other', avatar: 'B', text: '次、1万円送ったら2万円になるよ！私もやるから一緒にやろう！', time: '19:15' },
    ],
    choices: [
      { 
        text: 'じゃあ1万円送ってみる', 
        risk: '高', 
        comment: 'これは「ポンジ・スキーム」と呼ばれる詐欺の手口です。少額で信用させ、高額になった瞬間に連絡が取れなくなります。', 
        bestAction: '「お金が倍になる」という話は100%詐欺です。絶対に送金してはいけません。' 
      },
      { 
        text: '1000円くらいならいいかな？', 
        risk: '高', 
        comment: '成功例が続くとより利益が欲しくなり、いつの間にか高額を振り込んでしまいます。高額になった瞬間に連絡が取れなくなります。', 
        bestAction: '「お金が倍になる」という話は100%詐欺です。絶対に送金してはいけません。' 
      },
      { 
        text: 'ちょっと怖いからやめておく', 
        risk: '低', 
        comment: '素晴らしい判断です。「うまい話」には必ず裏があります。直感を信じて断りましょう。', 
        bestAction: '友達のアカウントが乗っ取られている可能性もあります。LINEなど別の手段で「さっきのメッセージ何？」と本人に確認するか、大人に相談しましょう。' 
      }
    ]
  };