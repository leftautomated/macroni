cask "macroni" do
  arch arm: "arm64", intel: "x64"

  version "0.1.17"
  sha256 arm:   "c28309c7e27edcd3e5eef4359b2c9f3defc4ff3868ff906c7648d25ea841cc65",
         intel: "12e48634c53e627a808a45e283c1458cdf94cad804e3ea90e736d4f26f5d142a"

  url "https://github.com/leftautomated/macroni/releases/download/v#{version}/macroni-v#{version}-macos-#{arch}.dmg"
  name "Macroni"
  desc "Record and replay mouse and keyboard actions with visual triggers"
  homepage "https://www.macroni.app/"

  auto_updates true
  depends_on macos: :ventura

  app "Macroni.app"
end
