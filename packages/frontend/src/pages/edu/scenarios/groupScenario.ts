//仲間はずれ編
export const groupScenario = {
    id: 'group',
    title: 'グループトークのトラブル',
    description: '17時集合。言葉足らずな返信がトラブルに…',
    messages: [
      { sender: 'other', avatar: 'A', text: '今日17時にカラオケ行かない？', time: '14:02' },
      { sender: 'self', avatar: '私', text: '俺はいいよ', time: '14:05' },

      { type: 'system', text: 'ーー 数十分後（集合時間） ーー' },

      { sender: 'other', avatar: 'B', text: 'あれ？17時になったよ！どこ？', time: '17:00' },
      { sender: 'other', avatar: 'C', text: '待ってるんだけど…遅くない？', time: '17:19' },
      { sender: 'other', avatar: 'A', text: '電話も出ないし、どうなってるの？', time: '17:38' },
      { sender: 'other', avatar: 'B', text: '最低過ぎる', time: '17:40' },
      { sender: 'other', avatar: 'A', text: 'もう次からお前のこと誘わないよ', time: '18:22' },
    ],
    choices: [
      {
        text: 'ごめん！行かないって意味の「いいよ」だった',
        risk: '低',
        comment: '言葉のニュアンスが伝わっていなかったことを認め、すぐに謝るのは良い対応です。',
        bestAction: 'テキストメッセージでは表情が見えないため、誤解が起きやすいです。「行けない」「パスする」など、誰にでも伝わるはっきりした言葉を使いましょう。'
      },
      {
        text: 'いや、行かないって言ったんだけど？',
        risk: '高',
        comment: '相手は「来る」と信じて待たされていたので、逆なでする言い方は喧嘩の原因になります。',
        bestAction: '自分は正しく伝えたつもりでも、相手に伝わっていなければコミュニケーションは成立していません。まずは待たせたことを謝り、冷静に誤解を解きましょう。'
      },
      {
        text: '（気まずいので無視する）',
        risk: '高',
        comment: '無視は「既読スルー」として、相手の不信感や怒りを最大級に高めてしまいます。',
        bestAction: 'トラブルから逃げると、翌日の学校でさらに気まずくなります。勇気を出して一言返信するか、電話で直接話すのが関係修復の近道です。'
      }
    ]
  };