const express = require('express')
const app = express()
const port = 3000
let booklog = {} // 本当は配列にしたい

app.use(express.json())

app.post('/booklog', (req, res) => {
    // 本来であればDBに接続する→サーバ落としたらログが消える
    booklog = req.body // 上書き保存の処理になっている

    if (!(booklog.name && booklog.text)) {
        return res.json({
            "ok": false,
            "error": "invalid parameter"
        })
    }

    res.json({
        "ok": true,
        "booklog": booklog
    })
})

app.get("/booklog", (req, res) => {
    res.json({
        "ok": true,
        "booklog": [
            booklog // 配列にするとここの処理が複雑になる
        ]
    })
})

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`)
})