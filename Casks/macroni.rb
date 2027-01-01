cask "macroni" do
  arch arm: "arm64", intel: "x64"

  version "0.1.18"
  sha256 arm:   "ea1bd6bdcdc04767365cb8de5d132e075343167aeceafda428b07705a22ba60e",
         intel: "7638dd8dfd63f5bf3d4b1a8e194bbad99415c6caeda8351c739cc5698fd6b21a"

  url "https://github.com/leftautomated/macroni/releases/download/v#{version}/macroni-v#{version}-macos-#{arch}.dmg"
  name "Macroni"
  desc "Record and replay mouse and keyboard actions with visual triggers"
  homepage "https://www.macroni.app/"

  auto_updates true
  depends_on macos: :ventura

  app "Macroni.app"
end
