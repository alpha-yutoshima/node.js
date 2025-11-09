FROM node:20

WORKDIR /share

COPY ./share ./

# 依存関係をインストール（expressの型も含めて）
RUN npm install

# ビルドを実行
RUN npm run build

ENTRYPOINT [ "node", "build/index.js" ]
