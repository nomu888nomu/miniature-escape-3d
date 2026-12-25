# 小さな部屋の脱出コレクション　Little Rooms

[ブラウザで遊ぶ ／ Play in your browser](https://nomu888nomu.github.io/miniature-escape-3d/)

小さな箱庭をめぐる、難易度 ★★☆☆☆ の脱出ゲームです。今回の収録作は「潮風のガラス工房」です。日本語と英語で遊べます。

| ステージ | 部屋数 | 手掛かり |
| --- | ---: | --- |
| 01　潮風のガラス工房 | 2 | 工房と港を巡って、岬の灯台に光をともす |

## 遊び方

- 家具をタップすると近づき、上部の現在地に家具の名前が加わります。手掛かりや入力装置のほか、細かい仕掛けももう一度タップすると正面から拡大して操作できます。箱の開閉や品物の入手は、全景から数えて3段階目で行います。
- ヒントの隣のカメラから「写真を撮る」で構図と仕掛けの状態を記録できます。「写真を確認する」で見返せます。入力装置に近づいてから開くと「写真を見ながら入力」も使えます。写真は進行と一緒に保存され、最初からやり直すと消えます。
- 入力装置の付いた板全体をタップできます。解錠後も操作でき、ひとつの装置に複数の答えがある場合もあります。開いた引き出しに品物が残っているときは取っ手でも受け取れます。
- 持ち物を選んで使う場所をタップします。選択中の持ち物を再タップすると拡大し、左右のボタンで裏返せます。拡大中も持ち物欄はそのまま使えます。エルフが品名を教えてくれます。「戻る」で閉じると手ぶらになります。持ち物欄は両端のボタンで5個ずつ切り替えます。合成は拡大中に別の持ち物を選び、大きな模型をタップします。取り付け面がある場合は、本体を拡大してその面を表示してから部品を選びます。向きのない組み合わせはどちらを拡大しても合成できます。
- 「戻る」で一歩下がります。部屋の全景からは前の部屋に戻り、長押しすると最初の部屋へ戻ります。
- 材料の順番が違うときなどは、エルフが理由を教えてくれます。電球ボタンから、画像付きのヒントか答えを選べます。歯車ボタンで言語、音楽、効果音を設定できます。
- 途中経過とクリア記録はブラウザに自動保存します。前作とは別に記録し、言語と音量の設定だけを引き継ぎます。端末やブラウザを変えたり、サイトデータを削除したりすると引き継げません。

## Play

Choose **English** on the title screen. Tap furniture to move closer and tap again to inspect a clue or use a control. Select an item to use it, or tap it again to examine it. Use the buttons at either end of your inventory to change pages. To combine two items, select the second one while examining the first and tap the large model. Use **Back** to return one step and hold it to return to the first room. The elf will tell you when a step is missing. Use the light bulb for illustrated hints or solutions. Use the camera to save a view. At a control panel, choose **View photos**, then **Keep in view** to reference a clue while tapping. Each stage saves separately in your browser.

## ローカルで遊ぶ・テストする

WebGL が使用できるブラウザで `index.html` を開きます。ゲーム本体、音楽、画像はすべて同梱しています。音は最初のタップから流れます。

単一ファイル版は Node.js で `node build.cjs` を実行すると `little-rooms.html` に書き出せます。公開サイトとローカル版のセーブデータは別です。

開発用の動作確認には Chrome と Playwright が必要です。`node test.cjs` でタッチ操作、再開、全景での家具の間隔、ページ送り、写真の保存と参照、時間を空けて開く左右の引き出し、解錠後の再操作、通常ルートとヒント順でのクリア、手掛かりの早すぎる消費や順番を変えた場合の進行を検査します。`--quick` を付けると攻略テストの演出待ちと再描画を省略します。

3D rendering uses [Three.js](https://threejs.org/). See [Three-LICENSE.txt](Three-LICENSE.txt).
