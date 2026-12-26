fx_version 'cerulean'
game 'gta5'
lua54 'yes'
use_experimental_fxv2_oal 'yes'

name 'gldnrmz-housekeeper'
author 'gldnrmz'
description 'House cleaning job (Qbox, QBCore, ESX via community_bridge)'
version '2.1.0'

ox_libs { 'locale' }

shared_scripts {
    '@ox_lib/init.lua',
    'config.lua',
}

client_scripts {
    'client/main.lua',
    'client/house.lua',
}

server_script 'server/main.lua'

ui_page 'html/index.html'

files {
    'locales/*.json',
    'html/index.html',
    'html/style.css',
    'html/app.js',
}

dependencies {
    'community_bridge',
    '/onesync',
    'ox_lib',
    'qb-interior',
}
