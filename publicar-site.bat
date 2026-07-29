@echo off
cd /d "%~dp0"
echo Publicando as mudancas da Central das Cartas no GitHub...
echo.
git push origin master:main
echo.
echo ===================================
echo TERMINOU. Leia o que apareceu acima.
echo Se nao aparecer nada em vermelho, deu certo.
echo Se aparecer erro, tire um print e mande para o Claude.
echo ===================================
pause
