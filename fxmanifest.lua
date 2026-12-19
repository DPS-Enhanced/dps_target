-- FX Information
fx_version 'cerulean'
use_experimental_fxv2_oal 'yes'
nui_callback_strict_mode 'true'
lua54 'yes'
game 'gta5'

-- Resource Information
name 'dps_target'
author 'DPS Enhanced, built on ox_target by Overextended'
-- The ox_target release this build is made from. Other resources read this number to check
-- ox_target is new enough, so it stays. The DPS build's own number is the line under it.
version '1.18.1'
dps_version '1.0.0'
repository 'https://github.com/DPS-Enhanced/dps_target'
description 'The DPS target eye: a small quiet dot and plain words, for FiveM for GTAV Enhanced. Built on ox_target by Overextended.'

-- Manifest
ui_page 'web/index.html'

shared_scripts {
    '@ox_lib/init.lua',
}

client_scripts {
    'client/main.lua',
}

server_scripts {
    'server/main.lua'
}

files {
    'web/**',
    'locales/*.json',
    'client/api.lua',
    'client/utils.lua',
    'client/state.lua',
    'client/debug.lua',
    'client/defaults.lua',
    'client/framework/nd.lua',
    'client/framework/ox.lua',
    'client/framework/esx.lua',
    'client/framework/qbx.lua',
    'client/compat/qtarget.lua',
}

provide 'qtarget'
provide 'qb-target'
-- Every resource asks for this one by the name ox_target. It answers to that name, so none of
-- them needs a change. Do not also run a resource that is really called ox_target.
provide 'ox_target'

dependency 'ox_lib'
