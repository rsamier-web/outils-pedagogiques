set -e
cd "$(dirname "$0")"
npx esbuild src/app.jsx --bundle --minify --format=iife --target=es2019 --loader:.json=json --jsx=automatic --define:process.env.NODE_ENV='"production"' --outfile=dist/app.js --log-level=warning
python3 - <<'PY'
t=open("src/template.html",encoding="utf8").read()
js=open("dist/app.js",encoding="utf8").read().replace("</script","<\\/script")
open("dist/index.html","w",encoding="utf8").write(t.replace("/*APP*/",js,1))
PY
ls -la dist
